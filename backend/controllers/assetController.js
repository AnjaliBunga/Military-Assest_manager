import Asset from "../models/Asset.js";

export const createAsset = async (req, res) => {
  try {
    const { assetName, category, quantity, base } = req.body;
    const newAsset = await Asset.create({ assetName, category, quantity, base });
    return res.status(201).json(newAsset);
  } catch (error) {
    return res.status(500).json({ message: "Asset creation failed.", error: error.message });
  }
};

export const getAssets = async (req, res) => {
  try {
    const query = {};

    if (req.query.base) {
      query.base = req.query.base;
    }

    if (req.query.category) {
      query.category = req.query.category;
    }

    const assets = await Asset.find(query).sort({ createdAt: -1 });
    return res.status(200).json(assets);
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch assets.", error: error.message });
  }
};

export const getAssetById = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found." });
    }
    return res.status(200).json(asset);
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch asset.", error: error.message });
  }
};

export const updateAsset = async (req, res) => {
  try {
    const asset = await Asset.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!asset) {
      return res.status(404).json({ message: "Asset not found." });
    }

    return res.status(200).json(asset);
  } catch (error) {
    return res.status(500).json({ message: "Asset update failed.", error: error.message });
  }
};

export const deleteAsset = async (req, res) => {
  try {
    const asset = await Asset.findByIdAndDelete(req.params.id);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found." });
    }
    return res.status(200).json({ message: "Asset deleted successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Asset delete failed.", error: error.message });
  }
};
