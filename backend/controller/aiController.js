import Student from "../model/student.js";
import { generateAIResponse } from "../config/gemini.js";

// General AI chatbot
export const chatAI = async (req, res, next) => {

    try {

        const { message } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                message: "Please enter a question"
            });
        }

        if (message.length > 4000) {
            return res.status(400).json({
                message: "Question is too long"
            });
        }

        const reply = await generateAIResponse(message);

        res.status(200).json({
            message: "AI response generated successfully",
            role: req.user.role,
            reply
        });

    } catch (error) {
        next(error);
    }
};


// Personal profile
export const profileAI = async (req, res, next) => {

    try {

        const student = req.user;

        res.status(200).json({
            message: "Profile retrieved successfully",
            reply: `Hello ${student.name}! You are registered as a ${student.role} in the Student Management System.`,
            profile: {
                name: student.name,
                department: student.department,
                age: student.age,
                role: student.role
            }
        });

    } catch (error) {
        next(error);
    }
};


// Admin-only student analysis
export const analyzeStudents = async (req, res, next) => {

    try {

        const { message } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                message: "Please enter a question"
            });
        }

        if (message.length > 4000) {
            return res.status(400).json({
                message: "Question is too long"
            });
        }

        const totalStudents = await Student.countDocuments({
            role: "user"
        });

        const departments = await Student.aggregate([
            {
                $match: { role: "user" }
            },
            {
                $group: {
                    _id: "$department",
                    count: { $sum: 1 }
                }
            }
        ]);

        const prompt = `
            You are a student data analyst.

            Total students: ${totalStudents}

            Department-wise data:
            ${JSON.stringify(departments)}

            Admin question:
            ${message}

            Answer using the provided data.
            Do not invent missing information.
        `;

        const reply = await generateAIResponse(prompt);

        res.status(200).json({
            message: "Student analysis successful",
            role: req.user.role,
            totalStudents,
            departments,
            reply
        });

    } catch (error) {
        next(error);
    }
};