import express from "express";
import {
  createProject,
  getProjects,
  getProjectsByUserId,
  getProjectById,
  updateProject,
  deleteProject,
 getProjectByInviteCode,
} from "../controllers/projectController.js";

import { protect ,manager,admin } from "../middlewere/authMiddleware.js";

const router = express.Router();

router.post("/",protect,admin, createProject);

router.get("/", protect, getProjects);

router.get("/user/", protect, getProjectsByUserId);

router.get("/:id",protect, getProjectById);

router.get("/inviteCode/:id",protect,admin, getProjectByInviteCode);

router.put("/:id", protect,admin, updateProject);

router.delete("/:id",protect,admin, deleteProject);

export default router;