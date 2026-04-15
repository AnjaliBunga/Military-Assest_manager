import Asset from "../models/Asset.js";
import Transfer from "../models/Transfer.js";

export const createTransfer = async (req, res) => {
  try {
    const { assetId, fromBase, toBase, quantity } = req.body;

    if (!assetId || !fromBase || !toBase || !quantity) {
      return res.status(400).json({ message: "All transfer fields are required." });
    }

    if (fromBase === toBase) {
      return res.status(400).json({ message: "Source and destination base must differ." });
    }

    const sourceAsset = await Asset.findOne({ _id: assetId, base: fromBase });
    if (!sourceAsset) {
      return res.status(404).json({ message: "Source asset not found for selected base." });
    }

    if (sourceAsset.quantity < quantity) {
      return res.status(400).json({ message: "Insufficient source quantity." });
    }

    sourceAsset.quantity -= quantity;
    await sourceAsset.save();

    let destinationAsset = await Asset.findOne({
      assetName: sourceAsset.assetName,
      category: sourceAsset.category,
      base: toBase,
    });

    if (destinationAsset) {
      destinationAsset.quantity += quantity;
      await destinationAsset.save();
    } else {
      destinationAsset = await Asset.create({
        assetName: sourceAsset.assetName,
        category: sourceAsset.category,
        quantity,
        base: toBase,
      });
    }

    const transfer = await Transfer.create({ assetId, fromBase, toBase, quantity });
    return res.status(201).json({ transfer, destinationAsset });
  } catch (error) {
    return res.status(500).json({ message: "Transfer failed.", error: error.message });
  }
};

export const getTransfers = async (req, res) => {
  try {
    const transfers = await Transfer.find().populate("assetId", "assetName category").sort({ date: -1 });
    return res.status(200).json(transfers);
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch transfers.", error: error.message });
  }
};

export const deleteTransfer = async (req, res) => {
  try {
    const transfer = await Transfer.findById(req.params.id);
    if (!transfer) {
      return res.status(404).json({ message: "Transfer not found." });
    }

    const sourceAsset = await Asset.findById(transfer.assetId);
    if (!sourceAsset) {
      return res.status(404).json({ message: "Source asset for transfer not found." });
    }

    const destinationAsset = await Asset.findOne({
      assetName: sourceAsset.assetName,
      category: sourceAsset.category,
      base: transfer.toBase,
    });

    if (!destinationAsset || destinationAsset.quantity < transfer.quantity) {
      return res.status(400).json({
        message: "Cannot delete transfer because destination quantity is insufficient to rollback.",
      });
    }

    sourceAsset.quantity += transfer.quantity;
    destinationAsset.quantity -= transfer.quantity;

    await sourceAsset.save();
    await destinationAsset.save();

    if (destinationAsset.quantity === 0) {
      await Asset.findByIdAndDelete(destinationAsset._id);
    }

    await Transfer.findByIdAndDelete(transfer._id);
    return res.status(200).json({ message: "Transfer deleted and quantities rolled back." });
  } catch (error) {
    return res.status(500).json({ message: "Unable to delete transfer.", error: error.message });
  }
};
