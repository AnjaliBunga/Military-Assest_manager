import express from "express";
import { createAssignment, getAssignments } from "../controllers/assignmentController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(authMiddleware);
router.route("/").post(roleMiddleware("Admin", "Logistics"), createAssignment).get(getAssignments);

export default router;
