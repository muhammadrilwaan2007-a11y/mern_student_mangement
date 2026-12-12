
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const API_URL = `${BASE_URL.replace(/\/$/, "")}/api/documents`;

// Upload PDF
export const uploadPDF = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_URL}/upload`, {
        method: "POST",
        body: formData
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "PDF upload failed");
    }

    return data;
};

// Ask questions
export const askPDFQuestion = async (question, documentId) => {
    const response = await fetch(`${API_URL}/ask`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            question,
            documentId
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to get answer");
    }

    return data;
};
