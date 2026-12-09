import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/students`;

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true
});

// Get all students
export const getAllStudents = async () => {
    const response = await api.get("/");
    return response.data;
};

// Register student
export const createStudent = async (student) => {
    const response = await api.post("/register", student, { withCredentials: true });
    return response.data;
};

// Login student
export const loginStudent = async (credentials) => {
    const response = await api.post("/login", credentials, { withCredentials: true });
    return response.data;
};

// Verify logged-in student
export const checkAuth = async () => {
    const response = await api.get("/me", { withCredentials: true });
    return response.data;
};

// Logout student
export const logoutStudent = async () => {
    const response = await api.post("/logout", {}, { withCredentials: true });
    return response.data;
};

// Get student by ID
export const getStudentById = async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
};

// Update student
export const updateStudentById = async (id, student) => {
    const response = await api.put(`/${id}`, student,{ withCredentials: true });
    return response.data;
};

// Delete student
export const deleteStudentById = async (id) => {
    const response = await api.delete(`/${id}`);
    return response.data;
};