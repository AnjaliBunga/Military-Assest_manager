import mongoose from "mongoose";

const transferSchema = new mongoose.Schema({
  assetId: { type: mongoose.Schema.Types.ObjectId, ref: "Asset", required: true },
  fromBase: { type: String, required: true, trim: true },
  toBase: { type: String, required: true, trim: true },
  quantity: { type: Number, required: true, min: 1 },
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Transfer", transferSchema);
