import express from "express";

import {
    getAllStudents,
    createStudent,
    getStudentById,
    updateStudentById,
    deleteStudentById,
    registerStudent,
    loginStudent,
    getCurrentStudent,
    logoutStudent
} from "../controller/studentController.js";

import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import sanitizeInput from "../middleware/sanitizeInput.js";

const router = express.Router();

// Authentication Routes
router.post("/register", sanitizeInput, registerStudent);

router.post("/login", sanitizeInput, loginStudent);

router.post("/logout", logoutStudent);

router.get("/me", authMiddleware, getCurrentStudent);

// Student CRUD Routes
router.get("/", authMiddleware, sanitizeInput, getAllStudents);

router.post(
    "/",
    authMiddleware,
    upload.single("file"),
    sanitizeInput,
    createStudent
);

router.get(
    "/:id",
    authMiddleware,
    sanitizeInput,
    getStudentById
);

router.put(
    "/:id",
    authMiddleware,
    upload.single("file"),
    sanitizeInput,
    updateStudentById
);

router.delete(
    "/:id",
    authMiddleware,
    sanitizeInput,
    deleteStudentById
);

export default router;