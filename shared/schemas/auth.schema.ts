import { z } from 'zod';

//for frontend validation
export const registerInputSchema = z.object({
    email: z.string().min(1, "Email is required").pipe(z.email("Invalid email format")),
    password: z.string().min(8, "Password must be atleast 8 characters"),
    confirmPassword: z.string().min(1, "Input to confirm password"),
    name: z.string().min(2, "Name must be atleast 2 characters"),
})

    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });

export type RegisterInput = z.infer<typeof registerInputSchema>;

//for backend validation of req.body
export const registerSchema = z.object({
    body: registerInputSchema
})

//frontend
export const loginInputSchema = z.object({
    email: z.string().min(1, "Email is required").pipe(z.email("Invalid email format")),
    password: z.string().min(8, "Password must be at least 8 characters"),

});
export type LoginInput = z.infer<typeof loginInputSchema>;

//backend
export const loginSchema = z.object({
    body: loginInputSchema
})
