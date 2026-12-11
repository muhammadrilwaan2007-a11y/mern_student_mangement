import Student from "../model/student.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import logger from "../utils/logger.js";

// REGISTER STUDENT
export const registerStudent = async (req, res, next) => {
    try {
        const { name, email, department, age, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            department,
            age,
            password: hashedPassword,
            role: "admin"
        });

        return res.status(201).json({
            success: true,
            message: "Student registered successfully",
            student
        });

    } catch (error) {
        next(error);
    }
};


// GET ALL STUDENTS
export const getAllStudents = async (req, res, next) => {
    try {
        const students = await Student.find()
            .select("-password");

        logger.info("ALL STUDENTS FETCHED SUCCESSFULLY");

        return res.status(200).json(students);

    } catch (error) {
        next(error);
    }
};


// CREATE STUDENT
export const createStudent = async (req, res, next) => {
    try {
        const {
            name,
            email,
            department,
            age,
            password
        } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            });
        }

        const result = await uploadToCloudinary(req.file.buffer);

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            department,
            age,
            password: hashedPassword,
            imageUrl: result.secure_url,
            imagePublicId: result.public_id
        });

        logger.info("Student added", {
            studentId: student.id
        });

        return res.status(201).json({
            success: true,
            message: "Student created successfully",
            student
        });

    } catch (error) {
        next(error);
    }
};


// GET STUDENT BY ID
export const getStudentById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ID"
            });
        }

        const student = await Student.findById(id)
            .select("-password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        return res.status(200).json(student);

    } catch (error) {
        next(error);
    }
};


// UPDATE STUDENT
export const updateStudentById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ID"
            });
        }

        const student = await Student.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        logger.info("Student updated", {
            studentId: student.id
        });

        return res.status(200).json({
            success: true,
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        next(error);
    }
};


// DELETE STUDENT
export const deleteStudentById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ID"
            });
        }

        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        logger.info("Student deleted", {
            studentId: student.id
        });

        return res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


// LOGIN STUDENT
export const loginStudent = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const student = await Student.findOne({
            email
        }).select("+password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: student._id.toString(),
                name: student.name
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Cookie configuration for development, Jest and production
        const isProduction = process.env.NODE_ENV === "production";

        res.cookie("token", token, {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "none" : "lax",
            maxAge: 24 * 60 * 60 * 1000,
            path: "/"
        });

        logger.info("Student logged in successfully", {
            studentId: student.id
        });

        return res.status(200).json({
            success: true,
            message: "Login successful"
        });

    } catch (error) {
        next(error);
    }
};


// GET CURRENT LOGGED-IN STUDENT
export const getCurrentStudent = async (req, res, next) => {
    res.set("Cache-Control", "no-store");

    try {
        console.log("Decoded JWT user:", req.user);

        const userId = req.user?.id;

        if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID in token"
            });
        }

        const student = await Student.findById(userId)
            .select("name email department age imageUrl role");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        return res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        console.log("PROFILE ERROR:", error.message);
        next(error);
    }
};


// LOGOUT STUDENT
export const logoutStudent = (req, res) => {
    const isProduction = process.env.NODE_ENV === "production";

    res.clearCookie("token", {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        path: "/"
    });

    return res.status(200).json({
        success: true,
        message: "Logout successful"
    });
};