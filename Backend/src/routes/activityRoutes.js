import express from "express";
import {
  createActivity,
  getActivities,
  getActivityById,
  updateActivity,
  deleteActivity,
  getActivitiesByProject,
  getActivitiesByWorkspace,
} from "../controllers/activityController.js";

import { protect } from "../middlewere/authMiddleware.js";

const router = express.Router();

router.post("/",protect , createActivity);

router.get("/", protect , getActivities);

router.get("/:id", protect , getActivityById);

router.put("/:id", protect , updateActivity);

router.delete("/:id", protect , deleteActivity);

router.get("/project/:projectId",protect , getActivitiesByProject);

router.get("/workspace/:workspaceId", protect , getActivitiesByWorkspace);

export default router;