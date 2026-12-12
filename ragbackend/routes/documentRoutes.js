import express from "express";

import {
    uploadDocument,
    askQuestion
} from "../controllers/documentController.js";

import upload from "../middleware/upload.js";

const router = express.Router();

// Temporary demo authentication
router.use((req, res, next) => {
    req.userId = "user_001";
    next();
});

// Upload PDF
router.post(
    "/upload",
    upload.single("file"),
    uploadDocument
);

// Ask PDF question
router.post("/ask", askQuestion);

export default router;