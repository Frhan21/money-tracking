import { z } from "zod";

// Validasi untuk registrasi user
export const registerSchema = z
    .object({
        name: z.string().min(2, "Minimal harus 2 karakter").max(50),
        email: z.email("Format email harus valid"),
        username: z
            .string()
            .min(3, "Username minimal 3 karakter")
            .max(30)
            .regex(/^[a-zA-Z0-9_]+$/, "Username hanya boleh huruf, angka, dan underscore"),
        password: z
            .string()
            .min(6, "Minimal harus 6 karakter")
            .regex(/[a-zA-Z]/, "Password harus mengandung huruf")
            .regex(/[0-9]/, "Password harus mengandung angka"),
        confirmPassword: z.string(),
    })
    .refine(data => data.password === data.confirmPassword, {
        message: "Konfirmasi password tidak sama",
        path: ["confirmPassword"],
    });

export const loginSchema = z.object({
    email: z.email("Format email tidak valid"),
    password: z.string().min(1, "Minimal harus 1 karakter"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
