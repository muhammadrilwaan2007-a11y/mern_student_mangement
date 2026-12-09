    import mongoose from "mongoose";

    const studentSchema = new mongoose.Schema({

        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true
        },

        department: {
            type: String,
            required: true
        },

        age: {
            type: Number,
            required: true,
            min: 18,
            max: 50
        },

        imageUrl: {
            type: String,
            default: ""
        },

        imagePublicId: {
            type: String,
            default: ""
        },
        password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        default: "student"
    }

    }, { timestamps: true });

    export default mongoose.model("Student", studentSchema);