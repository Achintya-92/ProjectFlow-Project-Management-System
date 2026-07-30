import express from "express";

import {registerUser, loginUser,  getProfile,InviteMember} from "../controllers/authController.js";
import { protect , verify , inviteVerify } from "../middlewere/authMiddleware.js";


const router = express.Router();

router.post("/invitemember",inviteVerify,InviteMember);

router.post("/register",verify, registerUser);

router.post("/login",verify, loginUser);

router.get("/profile", protect, getProfile);

export default router;