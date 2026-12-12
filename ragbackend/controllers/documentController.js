import { PDFParse } from "pdf-parse";
import mongoose from "mongoose";

import Document from "../model/Document.js";
import Chunk from "../model/Chunk.js";

import {
    createEmbedding,
    generateAnswer
} from "../services/geminiService.js";

// Split PDF text into chunks
const splitText = (text, chunkSize = 180, overlap = 30) => {
    const words = text.split(/\s+/).filter(Boolean);

    const chunks = [];

    for (
        let i = 0;
        i < words.length;
        i += chunkSize - overlap
    ) {
        const chunk = words
            .slice(i, i + chunkSize)
            .join(" ");

        if (chunk.trim()) {
            chunks.push(chunk);
        }
    }

    return chunks;
};

const cosineSimilarity = (left, right) => {
    let dotProduct = 0;
    let leftMagnitude = 0;
    let rightMagnitude = 0;

    for (let i = 0; i < left.length; i++) {
        dotProduct += left[i] * right[i];
        leftMagnitude += left[i] ** 2;
        rightMagnitude += right[i] ** 2;
    }

    if (!leftMagnitude || !rightMagnitude) return 0;

    return dotProduct / (Math.sqrt(leftMagnitude) * Math.sqrt(rightMagnitude));
};

// Upload PDF
export const uploadDocument = async (req, res) => {
    let document = null;

    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a PDF file"
            });
        }

        if (!req.userId) {
            return res.status(401).json({
                message: "User not authenticated"
            });
        }

        // Extract PDF text
        const parser = new PDFParse({
            data: new Uint8Array(req.file.buffer)
        });

        let result;

        try {
            result = await parser.getText();
        } finally {
            await parser.destroy();
        }

        const pdfText = result.text;

        if (!pdfText?.trim()) {
            return res.status(400).json({
                message: "No readable text found in PDF"
            });
        }

        // Split extracted text
        const textChunks = splitText(pdfText);

        // Save document details
        document = await Document.create({
            userId: req.userId,
            filename: req.file.originalname
        });

        // Generate embeddings and prepare chunks
        const chunkDocuments = [];

        for (const text of textChunks) {
            const embedding = await createEmbedding(
                text,
                "RETRIEVAL_DOCUMENT"
            );

            chunkDocuments.push({
                userId: req.userId,
                documentId: document._id,
                text,
                embedding
            });
        }

        // Save chunks in MongoDB
        await Chunk.insertMany(chunkDocuments);

        return res.status(201).json({
            success: true,
            message: "PDF uploaded and processed successfully",
            documentId: document._id,
            filename: document.filename,
            totalChunks: chunkDocuments.length
        });

    } catch (error) {
        console.error("PDF Upload Error:", error);

        // Remove incomplete document
        if (document) {
            await Chunk.deleteMany({
                documentId: document._id
            });

            await Document.findByIdAndDelete(document._id);
        }

        return res.status(500).json({
            success: false,
            message: "PDF upload failed",
            error: error.message
        });
    }
};

// Ask question about uploaded PDF
export const askQuestion = async (req, res) => {
    try {
        const { question, documentId } = req.body;

        if (!question?.trim() || !documentId) {
            return res.status(400).json({
                message: "Question and document ID are required"
            });
        }

        if (!req.userId) {
            return res.status(401).json({
                message: "User not authenticated"
            });
        }

        if (!mongoose.isValidObjectId(documentId)) {
            return res.status(400).json({
                message: "Invalid document ID"
            });
        }

        // Find document belonging to this user
        const document = await Document.findOne({
            _id: documentId,
            userId: req.userId
        });

        if (!document) {
            return res.status(404).json({
                message: "PDF not found"
            });
        }

        // Generate question embedding
        const questionEmbedding = await createEmbedding(
            question,
            "RETRIEVAL_QUERY"
        );

        // Search relevant PDF chunks
        let chunks = await Chunk.aggregate([
            {
                $vectorSearch: {
                    index: "vector_index",
                    path: "embedding",
                    queryVector: questionEmbedding,
                    numCandidates: 50,
                    limit: 5,
                    filter: {
                        $and: [
                            {
                                userId: {
                                    $eq: req.userId
                                }
                            },
                            {
                                documentId: {
                                    $eq: document._id
                                }
                            }
                        ]
                    }
                }
            }
        ]);

        if (!chunks.length) {
            const documentChunks = await Chunk.find({
                userId: req.userId,
                documentId: document._id
            })
                .select("text embedding")
                .lean();

            chunks = documentChunks
                .map(chunk => ({
                    ...chunk,
                    score: cosineSimilarity(
                        questionEmbedding,
                        chunk.embedding
                    )
                }))
                .sort((left, right) => right.score - left.score)
                .slice(0, 5);
        }

        if (!chunks.length) {
            return res.status(200).json({
                success: true,
                question,
                answer: "Answer not found in the uploaded document."
            });
        }

        // Prepare relevant context
        const context = chunks
            .map(chunk => chunk.text)
            .join("\n\n");

        // Generate answer using Gemini
        const answer = await generateAnswer(
            question,
            context
        );

        return res.status(200).json({
            success: true,
            question,
            answer,
            documentId
        });

    } catch (error) {
        console.error("Question Answering Error:", error);

        return res.status(500).json({
            success: false,
            message: "Question answering failed",
            error: error.message
        });
    }
};