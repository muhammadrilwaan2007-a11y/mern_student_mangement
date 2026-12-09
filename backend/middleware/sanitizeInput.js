import xss from "xss";

// HTML sanitization configuration
const xssOptions = {
    whiteList: {},
    stripIgnoreTag: true,
    stripIgnoreTagBody: ["script", "style"]
};

// Check dangerous MongoDB keys
const isDangerousKey = (key) => {
    return (
        key.startsWith("$") ||
        key.includes(".") ||
        ["__proto__", "constructor", "prototype"].includes(key)
    );
};

// Recursively sanitize input
const sanitizeValue = (value, key = "") => {

    // Preserve passwords exactly as entered
    if (key.toLowerCase() === "password" && typeof value === "string") {
        return value;
    }

    // Sanitize strings
    if (typeof value === "string") {
        return xss(value, xssOptions).trim();
    }

    // Sanitize arrays
    if (Array.isArray(value)) {
        return value.map(item => sanitizeValue(item));
    }

    // Sanitize objects
    if (value !== null && typeof value === "object") {

        const sanitizedObject = {};

        for (const [objectKey, objectValue] of Object.entries(value)) {

            // Remove dangerous MongoDB keys
            if (isDangerousKey(objectKey)) {
                continue;
            }

            sanitizedObject[objectKey] = sanitizeValue(
                objectValue,
                objectKey
            );
        }

        return sanitizedObject;
    }

    return value;
};

// Main middleware
const sanitizeInput = (req, res, next) => {

    try {

        // Sanitize request body
        if (req.body && typeof req.body === "object") {
            req.body = sanitizeValue(req.body);
        }

        // Sanitize query parameters
        const sanitizedQuery = sanitizeValue(req.query || {});

        Object.defineProperty(req, "query", {
            value: sanitizedQuery,
            writable: true,
            configurable: true,
            enumerable: true
        });

        // Sanitize route parameters
        if (req.params) {
            req.params = sanitizeValue(req.params);
        }

        next();

    } catch (error) {

        console.error("Input sanitization error:", error);

        return res.status(400).json({
            success: false,
            message: "Invalid request data"
        });
    }
};

export default sanitizeInput;