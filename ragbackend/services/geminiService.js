
import { GoogleGenAI } from "@google/genai";

let ai;

const getAI = () => {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is missing from .env");
    }

    if (!ai) {
        ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });
    }

    return ai;
};

// Generate embeddings
export const createEmbedding = async (
    text,
    taskType = "RETRIEVAL_DOCUMENT"
) => {
    try {
        const response = await getAI().models.embedContent({
            model: "gemini-embedding-001",
            contents: text,
            config: {
                taskType
            }
        });

        return response.embeddings[0].values;

    } catch (error) {
        console.error("Embedding Error:", error);
        throw error;
    }
};

// Generate answers from PDF context
export const generateAnswer = async (question, context) => {
    try {
        const response = await getAI().models.generateContent({
            model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
            contents: `
You are a PDF question-answering assistant.

Instructions:
- Answer using ONLY the provided document context.
- Do not use outside knowledge.
- Give clear and simple answers.
- For broad questions about what the PDF contains, summarize the main topics in the provided context.
- If the context contains useful information, answer from it instead of requiring an exact match to the question.
- If the answer is not available, say:
"Answer not found in the uploaded document."

Document Context:
${context}

Question:
${question}
`
        });

        return response.text;

    } catch (error) {
        console.error("Answer Generation Error:", error);
        throw error;
    }
};
