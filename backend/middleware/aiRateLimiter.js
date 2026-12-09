import rateLimit from "express-rate-limit";

const aiRateLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour

    max: 5, // Maximum 5 requests

    message: {
        success: false,
        message: "AI request limit reached. Try again after one hour."
    },

    standardHeaders: "draft-8",
    legacyHeaders: false,

    keyGenerator: (req) => req.user.id
});

export default aiRateLimiter;