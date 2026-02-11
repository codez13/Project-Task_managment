import express from "express";
import authenticate from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";
import { createProject, getAllProjects, getProjectById } from "../controllers/project.controller.js";

const router = express.Router();

// PROJECT_MANAGER can create projects
router.post("/", authenticate, authorize("PROJECT_MANAGER"), createProject);

// ADMIN + PROJECT_MANAGER can view projects
router.get("/", authenticate, authorize("ADMIN", "PROJECT_MANAGER"), getAllProjects);

// Get single project
router.get("/:id", authenticate, authorize("ADMIN", "PROJECT_MANAGER"), getProjectById);

export default router;
