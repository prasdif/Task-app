const { z } = require('zod');

const registerSchema = z.object({
    email: z.string().email({ message: "Invalid email address" }),
    password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
    role: z.enum(['user', 'admin']).optional()
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string()
});

const taskSchema = z.object({
    title: z.string().min(1, { message: "Title is required" }),
    description: z.string().optional()
});

module.exports = {
    registerSchema,
    loginSchema,
    taskSchema
};
