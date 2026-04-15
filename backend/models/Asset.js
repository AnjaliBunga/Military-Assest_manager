import mongoose from "mongoose";

const assetSchema = new mongoose.Schema(
  {
    assetName: { type: String, required: true, trim: true },
    category: { type: String, enum: ["Vehicle", "Weapon", "Ammo"], required: true },
    quantity: { type: Number, required: true, min: 0 },
    base: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Asset", assetSchema);
