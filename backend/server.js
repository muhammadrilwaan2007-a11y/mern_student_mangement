import "dotenv/config";

import app from "./app.js";
import { createServer } from "node:http";
import connectDB from "./config/db.js";
import { Server } from "socket.io";
import socketAuth from "./middleware/socketAuth.js";
import logger from "./utils/logger.js";

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = createServer(app);

// Allowed frontend origins
const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

// Initialize Socket.IO
const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        methods: ["GET", "POST"],
        credentials: true
    }
});

// JWT authentication middleware
io.use(socketAuth);

// Socket connection
io.on("connection", (socket) => {
    logger.info(`Authenticated user connected: ${socket.id}`);

    socket.on("disconnect", () => {
        logger.info(`User disconnected: ${socket.id}`);
    });
});

// Start application
async function startServer() {
    try {
        await connectDB();

        server.listen(PORT, "0.0.0.0", () => {
            logger.info(`Server running on port ${PORT}`);
            logger.info("Socket.IO authentication enabled");
        });

    } catch (error) {
        logger.error("Server startup failed:", {
            message: error.message,
            stack: error.stack
        });

        process.exit(1);
    }
}

startServer();