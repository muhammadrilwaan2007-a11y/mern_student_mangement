import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

// Generate AI response using Gemini
export const generateAIResponse = async (prompt) => {

    try {

        // Check API key
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            throw new Error("GEMINI_API_KEY is missing in .env file");
        }

        // Initialize Gemini
        const ai = new GoogleGenAI({
            apiKey: apiKey
        });

        // Generate response
        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
            contents: prompt
        });

        // Extract generated text
        const text = response.text;

        if (!text) {
            throw new Error("Gemini returned an empty response");
        }

        return text;

    } catch (error) {

        console.error("Gemini API Error:", error.message);

        throw error;
    }
};