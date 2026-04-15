import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema({
  assetId: { type: mongoose.Schema.Types.ObjectId, ref: "Asset", required: true },
  assignedTo: { type: String, required: true, trim: true },
  quantity: { type: Number, required: true, min: 1 },
  type: { type: String, enum: ["assigned", "expended"], required: true },
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Assignment", assignmentSchema);
