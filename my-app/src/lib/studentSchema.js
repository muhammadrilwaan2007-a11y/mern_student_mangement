import { z } from 'zod';

const clean = (text) => text.replace(/[<>]/g, '');

const studentSchema = z.object({

    Name: z.string()
        .trim()
        .min(4, "Minimum 4 characters required")
        .max(25, "Maximum 25 characters allowed")
        .regex(/^[a-zA-Z ]+$/, "Only letters allowed")
        .transform(clean),

    Email: z.string()
        .trim()
        .toLowerCase()
        .email("Invalid email address")
        .transform(clean),

    Age: z.number()
        .int()
        .min(18, "Minimum age is 18")
        .max(60, "Maximum age is 60"),

    course: z.string()
        .min(1, "Select a course")

});

export default studentSchema;