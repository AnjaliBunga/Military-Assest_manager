import Asset from "../models/Asset.js";
import Assignment from "../models/Assignment.js";

export const createAssignment = async (req, res) => {
  try {
    const { assetId, assignedTo, quantity, type } = req.body;

    if (!assetId || !assignedTo || !quantity || !type) {
      return res.status(400).json({ message: "All assignment fields are required." });
    }

    const asset = await Asset.findById(assetId);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found." });
    }

    if (asset.quantity < quantity) {
      return res.status(400).json({ message: "Insufficient quantity for assignment." });
    }

    asset.quantity -= quantity;
    await asset.save();

    const assignment = await Assignment.create({ assetId, assignedTo, quantity, type });
    return res.status(201).json(assignment);
  } catch (error) {
    return res.status(500).json({ message: "Assignment failed.", error: error.message });
  }
};

export const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find()
      .populate("assetId", "assetName category base")
      .sort({ date: -1 });
    return res.status(200).json(assignments);
  } catch (error) {
    return res.status(500).json({ message: "Unable to fetch assignments.", error: error.message });
  }
};
