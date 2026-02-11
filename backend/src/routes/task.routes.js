import express from "express";
import authenticate from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";
import { createTask, getTasksByProject, updateTaskStatus, getAllTasks} from "../controllers/task.controller.js";

const router = express.Router();

// PROJECT_MANAGER creates task
router.post("/", authenticate, authorize("PROJECT_MANAGER"), createTask);

// Get all tasks for a project (ADMIN + PM + TEAM_MEMBER)
router.get("/project/:projectId", authenticate, authorize("ADMIN","PROJECT_MANAGER","TEAM_MEMBER"), getTasksByProject);

// Update task status (TEAM_MEMBER only for their tasks)
router.put("/:id/status", authenticate, authorize("TEAM_MEMBER"), updateTaskStatus);

// GET all tasks (ADMIN or PROJECT_MANAGER)
router.get("/", authenticate, authorize("ADMIN", "PROJECT_MANAGER"), getAllTasks);


export default router;
