import express from "express";
import {
  createWorkspace,
  getWorkspaces,
  getWorkspaceById,
  updateWorkspace,
  deleteWorkspace,
  joinWorkspace,
  leaveWorkspace,
  regenerateInviteCode,
} from "../controllers/workspaceController.js";

import { protect ,manager,admin} from "../middlewere/authMiddleware.js";

const router = express.Router();

router.post("/", protect,admin, createWorkspace);

router.get("/", protect, getWorkspaces);

router.get("/:id", protect, getWorkspaceById);

router.put("/:id", protect, admin, updateWorkspace);

router.delete("/:id", protect, admin, deleteWorkspace);

router.post("/join", protect, joinWorkspace);

router.post("/:id/leave", protect, leaveWorkspace);

router.put("/:id/invite", protect, regenerateInviteCode);

export default router;