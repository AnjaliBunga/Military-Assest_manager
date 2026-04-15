import express from "express";
import { createTransfer, deleteTransfer, getTransfers } from "../controllers/transferController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(authMiddleware);
router.route("/").post(roleMiddleware("Admin", "Logistics"), createTransfer).get(getTransfers);
router.delete("/:id", roleMiddleware("Admin", "Logistics"), deleteTransfer);

export default router;
