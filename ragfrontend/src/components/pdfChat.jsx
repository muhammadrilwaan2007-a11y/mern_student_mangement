
import { useState } from "react";
import {
    uploadPDF,
    askPDFQuestion
} from "../services/service-pdfAPi";

function PdfChat() {
    const [file, setFile] = useState(null);
    const [documentId, setDocumentId] = useState("");
    const [messages, setMessages] = useState([]);
    const [question, setQuestion] = useState("");
    const [uploading, setUploading] = useState(false);
    const [asking, setAsking] = useState(false);
    const [error, setError] = useState("");

    const handleUpload = async () => {
        if (!file) {
            setError("Please select a PDF first.");
            return;
        }

        setUploading(true);
        setError("");

        try {
            const data = await uploadPDF(file);

            setDocumentId(data.documentId);
            setMessages([]);
            setError("");

            alert("PDF uploaded and processed successfully!");
        } catch (err) {
            setError(err.message);
        } finally {
            setUploading(false);
        }
    };

    const handleAsk = async (e) => {
        e.preventDefault();

        if (!documentId) {
            setError("Please upload a PDF first.");
            return;
        }

        if (!question.trim()) return;

        const currentQuestion = question.trim();

        setQuestion("");
        setError("");
        setMessages((prev) => [
            ...prev,
            { type: "question", text: currentQuestion }
        ]);

        setAsking(true);

        try {
            const data = await askPDFQuestion(
                currentQuestion,
                documentId
            );

            setMessages((prev) => [
                ...prev,
                { type: "answer", text: data.answer }
            ]);
        } catch (err) {
            setError(err.message);
        } finally {
            setAsking(false);
        }
    };

    return (
        <div style={{
            maxWidth: "850px",
            margin: "40px auto",
            padding: "24px",
            fontFamily: "Arial, sans-serif"
        }}>
            <h1>PDF Chat Assistant</h1>
            <p>Upload a PDF and ask questions about its content.</p>

            <div style={{
                padding: "20px",
                border: "1px solid #ccc",
                borderRadius: "10px",
                marginBottom: "24px"
            }}>
                <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={(e) => {
                        setFile(e.target.files?.[0] || null);
                        setDocumentId("");
                        setMessages([]);
                        setError("");
                    }}
                />

                {file && (
                    <p>Selected file: {file.name}</p>
                )}

                <button
                    onClick={handleUpload}
                    disabled={!file || uploading}
                    style={{ marginTop: "12px" }}
                >
                    {uploading ? "Uploading PDF..." : "Upload PDF"}
                </button>

                {documentId && (
                    <p style={{ color: "green" }}>
                        PDF ready! You can now ask questions.
                    </p>
                )}
            </div>

            <div style={{
                minHeight: "250px",
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "20px",
                marginBottom: "16px"
            }}>
                {messages.length === 0 && (
                    <p>Upload a PDF to start your conversation.</p>
                )}

                {messages.map((message, index) => (
                    <div key={index} style={{
                        marginBottom: "16px",
                        textAlign:
                            message.type === "question"
                                ? "right"
                                : "left"
                    }}>
                        <strong>
                            {message.type === "question"
                                ? "You"
                                : "AI Assistant"}
                        </strong>

                        <p>{message.text}</p>
                    </div>
                ))}

                {asking && <p>AI is thinking...</p>}
            </div>

            <form onSubmit={handleAsk}>
                <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask something about your PDF..."
                    disabled={!documentId || asking}
                    style={{
                        width: "75%",
                        padding: "12px",
                        boxSizing: "border-box"
                    }}
                />

                <button
                    type="submit"
                    disabled={!documentId || asking || !question.trim()}
                    style={{ padding: "12px" }}
                >
                    {asking ? "Thinking..." : "Ask"}
                </button>
            </form>

            {error && (
                <p style={{ color: "red", marginTop: "16px" }}>
                    {error}
                </p>
            )}
        </div>
    );
}

export default PdfChat;
