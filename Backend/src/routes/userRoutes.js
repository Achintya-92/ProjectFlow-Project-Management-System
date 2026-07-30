import express from "express";

import {
  getProfile,
  updateProfile,
  changePassword,
  getUsers,
  getUser,
  updateUserRole,
  deleteUser,
  getWorkspaceUser
} from "../controllers/userController.js";

import {
  protect,
  admin,
} from "../middlewere/authMiddleware.js";

const router = express.Router();

// Logged in User
router.get("/profile", protect, getProfile);

router.put("/profile", protect, updateProfile);

router.put("/change-password", protect, changePassword);

// Admin
router.get("/", getUsers);

router.get("/:id", protect, getUser);

router.get("/workspace/:id",protect, getWorkspaceUser);
router.put("/:id", protect, admin, updateUserRole);

router.delete("/:id", protect, admin, deleteUser);

export default router;