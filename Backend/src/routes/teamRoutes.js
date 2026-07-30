import express from "express";
import {
  createTeam,
  getTeams,
  getProjectTeams,
  getMyTeams,
  getTeamById,
  updateTeam,
  deleteTeam,
} from "../controllers/teamController.js";

import { protect } from "../middlewere/authMiddleware.js";

const router = express.Router();


router.post("/", protect, createTeam);

router.get("/", protect, getTeams);

router.get("/my-teams", protect, getMyTeams);

router.get("/project/:id", protect, getProjectTeams);

router.get("/:id", protect, getTeamById);

router.put("/:id", protect, updateTeam);

router.delete("/:id", protect, deleteTeam);

export default router;