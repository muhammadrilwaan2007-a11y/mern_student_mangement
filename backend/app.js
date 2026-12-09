import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js";

import sanitizeInput from "./middleware/sanitizeInput.js";
import { errorHandler } from "./middleware/errorHandler.js";

import logger from "./utils/logger.js";

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"]
    })
);

// Parse request data
app.use(express.json({ limit: "10kb" }));

app.use(
    express.urlencoded({
        extended: true,
        limit: "10kb"
    })
);

// Cookie parser
app.use(cookieParser());

// Winston request logging middleware
app.use((req, res, next) => {
    logger.info("Incoming API request", {
        method: req.method,
        url: req.originalUrl,
        ip: req.ip
    });

    res.on("finish", () => {
        logger.info("API response", {
            method: req.method,
            url: req.originalUrl,
            statusCode: res.statusCode
        });
    });

    next();
});

// Input sanitization
app.use(sanitizeInput);

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Student Management System API is running"
    });
});
app.get("/Health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is healthy and running"
    });
});

// API routes
app.use("/api/students", studentRouter);
app.use("/api/ai", aiRouter);

// Error handler
app.use(errorHandler);


export default app;