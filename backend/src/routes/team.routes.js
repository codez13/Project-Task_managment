import express from "express";
import authenticate from "../middleware/auth.middleware.js"; // if needed
import { authorize } from "../middleware/role.middleware.js"; // if needed
import { getAllTeams, createTeam } from "../controllers/team.controller.js";

const router = express.Router();

// Public routes example (remove authenticate/authorize if not needed)
router.get("/", authenticate, authorize("ADMIN"), getAllTeams);
router.post("/", authenticate, authorize("ADMIN"), createTeam);

export default router;
