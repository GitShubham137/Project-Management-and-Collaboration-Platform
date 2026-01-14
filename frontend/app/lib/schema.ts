// import { PassThrough } from "stream"
import { z } from "zod"

export const signInSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Invalid password"),
})

export const signUpSchema = z.object({
    name: z.string().min(2, "Name is required"), // Added min length
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(8, 'Confirm password must be at least 8 characters')
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"], // This tells Zod to put the error on the confirmPassword field
});