import express from "express";

import {
    chatAI,
    profileAI,
    analyzeStudents
} from "../controller/aiController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";
import sanitizeInput from "../middleware/sanitizeInput.js";

const router = express.Router();

// General AI chatbot
router.post(
    "/chat",
    authMiddleware,
    sanitizeInput,
    aiRateLimiter,
    chatAI
);

// Student profile
router.get(
    "/profile",
    authMiddleware,
    profileAI
);

// Admin-only student analysis
router.post(
    "/analyze",
    authMiddleware,
    roleMiddleware("admin"),
    sanitizeInput,
    aiRateLimiter,
    analyzeStudents
);

export default router;