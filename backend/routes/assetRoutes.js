import express from "express";
import {
  createAsset,
  deleteAsset,
  getAssetById,
  getAssets,
  updateAsset,
} from "../controllers/assetController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.route("/")
  .post(roleMiddleware("Admin"), createAsset)
  .get(getAssets);

router.route("/:id")
  .get(getAssetById)
  .put(roleMiddleware("Admin", "Commander"), updateAsset)
  .delete(roleMiddleware("Admin"), deleteAsset);

export default router;
