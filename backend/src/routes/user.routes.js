import express from "express";
import authenticate from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";
import { getAllUsers, updateUserRole, createUser } from "../controllers/user.controller.js";

const router = express.Router();

router.get("/", authenticate, authorize("ADMIN"), getAllUsers);
router.post("/", authenticate, authorize("ADMIN"), createUser);
router.put("/:id/role", authenticate, authorize("ADMIN"), updateUserRole);

export default router;
