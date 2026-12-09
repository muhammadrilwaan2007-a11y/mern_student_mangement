import logger from "../utils/logger.js";

export function errorHandler(error, req, res, next) {

    // Invalid MongoDB ID
    if (error.name === "CastError") {
        logger.warn("Invalid MongoDB ID", {
            url: req.originalUrl,
            method: req.method,
            message: error.message
        });

        return res.status(400).json({
            success: false,
            message: "Invalid ID"
        });
    }

    // MongoDB validation error
    if (error.name === "ValidationError") {
        logger.warn("MongoDB validation error", {
            url: req.originalUrl,
            method: req.method,
            message: error.message
        });

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    // Duplicate email
    if (error.code === 11000) {
        logger.warn("Duplicate email detected", {
            url: req.originalUrl,
            method: req.method
        });

        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    // Rate limit error
    if (error.status === 429 || error.statusCode === 429) {
        logger.warn("Rate limit exceeded", {
            url: req.originalUrl,
            method: req.method
        });

        return res.status(429).json({
            success: false,
            message: "Too many requests. Please try again later."
        });
    }

    // Other server errors
    logger.error("Internal server error", {
        url: req.originalUrl,
        method: req.method,
        message: error.message,
        stack: error.stack
    });

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
}