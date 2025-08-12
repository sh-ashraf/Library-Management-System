import { Router } from "express";
import { register, login, profile } from "./user.controller.js";
import { authMiddleware } from "../../middleware/auth.js";
import { loginLimiter } from "../../middleware/rateLimit.js";

const router = Router();

// Public Routes
router.post("/register", register);
router.post("/login", loginLimiter, login); 

// Protected Routes
router.get("/profile", authMiddleware, profile);

export default router;
