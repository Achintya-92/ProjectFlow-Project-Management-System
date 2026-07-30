import express from "express";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskByProjectId
} from "../controllers/taskController.js";

import { protect } from "../middlewere/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createTask);

router.get("/", protect, getTasks);

router.get("/:id", protect, getTaskById);

router.get("/project/:id", protect, getTaskByProjectId);

router.put("/:id", protect, updateTask);

router.delete("/:id", protect, deleteTask);

export default router;