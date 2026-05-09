import { z } from 'zod';
export declare const registerInputSchema: z.ZodObject<{
    email: z.ZodPipe<z.ZodString, z.ZodEmail>;
    password: z.ZodString;
    confirmPassword: z.ZodString;
    name: z.ZodString;
}, z.core.$strip>;
export type RegisterInput = z.infer<typeof registerInputSchema>;
export declare const registerSchema: z.ZodObject<{
    body: z.ZodObject<{
        email: z.ZodPipe<z.ZodString, z.ZodEmail>;
        password: z.ZodString;
        confirmPassword: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const loginInputSchema: z.ZodObject<{
    email: z.ZodPipe<z.ZodString, z.ZodEmail>;
    password: z.ZodString;
}, z.core.$strip>;
export type LoginInput = z.infer<typeof loginInputSchema>;
export declare const loginSchema: z.ZodObject<{
    body: z.ZodObject<{
        email: z.ZodPipe<z.ZodString, z.ZodEmail>;
        password: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
//# sourceMappingURL=auth.schema.d.ts.map