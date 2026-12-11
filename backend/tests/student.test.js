import "dotenv/config";
import mongoose from "mongoose";
import request from "supertest";
import { jest } from "@jest/globals";

// MOCK CLOUDINARY UPLOAD
jest.unstable_mockModule("../utils/uploadToCloudinary.js", () => ({
    uploadToCloudinary: jest.fn().mockResolvedValue({
        secure_url: "https://example.com/test-image.jpg",
        public_id: "test-image"
    })
}));

// IMPORT AFTER MOCKING
const { default: app } = await import("../app.js");
const { default: connectDB } = await import("../config/db.js");

const agent = request.agent(app);

let studentId;

const testStudent = {
    name: "CRUD Test Student",
    email: `crud-${Date.now()}@gmail.com`,
    password: "testpassword123",
    department: "Computer Science",
    age: 21
};


// DATABASE CONNECTION AND LOGIN
beforeAll(async () => {

    await connectDB();

    const login = await agent
        .post("/api/students/login")
        .send({
            email: process.env.TEST_EMAIL,
            password: process.env.TEST_PASSWORD
        });

   console.log("LOGIN STATUS:", login.status);
console.log("LOGIN RESPONSE:", login.body);
console.log("TEST EMAIL:", process.env.TEST_EMAIL);

    expect(login.status).toBe(200);

    const profile = await agent.get("/api/students/me");

    expect(profile.status).toBe(200);

    console.log("Logged in as:", profile.body.student.name);

}, 30000);


// DISCONNECT DATABASE
afterAll(async () => {

    await mongoose.disconnect();

    console.log("MongoDB Disconnected");

}, 10000);


// COMPLETE CRUD OPERATIONS
describe("Student CRUD Operations", () => {

    test("CREATE - Add new student", async () => {

        const createResponse = await agent
            .post("/api/students")
            .field("name", testStudent.name)
            .field("email", testStudent.email)
            .field("password", testStudent.password)
            .field("department", testStudent.department)
            .field("age", String(testStudent.age))
            .attach("file", Buffer.from("test image"), {
                filename: "test.jpg",
                contentType: "image/jpeg"
            });

        console.log("\nCREATE RESPONSE:", createResponse.status);
        console.log(createResponse.body);

        expect(createResponse.status).toBe(201);

        expect(createResponse.body.message).toBe(
            "Student created successfully"
        );

        studentId = createResponse.body.student._id;

        expect(studentId).toBeDefined();

    });


    test("READ - Get all students", async () => {

        const response = await agent.get("/api/students");

        console.log("\nREAD ALL STATUS:", response.status);

        expect(response.status).toBe(200);

        expect(Array.isArray(response.body)).toBe(true);

        const student = response.body.find(
            item => item._id === studentId
        );

        expect(student).toBeDefined();

        expect(student.name).toBe(testStudent.name);

    });


    test("READ - Get student by ID", async () => {

        const response = await agent.get(
            `/api/students/${studentId}`
        );

        console.log("\nREAD ONE:", response.body);

        expect(response.status).toBe(200);

        expect(response.body._id).toBe(studentId);

        expect(response.body.name).toBe(testStudent.name);

    });


    test("UPDATE - Update student details", async () => {

        const response = await agent
            .put(`/api/students/${studentId}`)
            .send({
                name: "Updated Student",
                email: testStudent.email,
                department: "Information Technology",
                age: 22
            });

        console.log("\nUPDATE RESPONSE:", response.status);
        console.log(response.body);

        expect(response.status).toBe(200);

    });


    test("VERIFY - Check updated student details", async () => {

        const response = await agent.get(
            `/api/students/${studentId}`
        );

        expect(response.status).toBe(200);

        expect(response.body.name).toBe("Updated Student");

        expect(response.body.department).toBe(
            "Information Technology"
        );

        expect(response.body.age).toBe(22);

    });


    test("DELETE - Delete student", async () => {

        const response = await agent.delete(
            `/api/students/${studentId}`
        );

        console.log("\nDELETE RESPONSE:", response.status);
        console.log(response.body);

        expect(response.status).toBe(200);

        expect(response.body.message).toBe(
            "Student deleted successfully"
        );

    });


    test("VERIFY - Student should no longer exist", async () => {

        const response = await agent.get(
            `/api/students/${studentId}`
        );

        expect(response.status).toBe(404);

        expect(response.body.message).toBe(
            "Student not found"
        );

    });

});