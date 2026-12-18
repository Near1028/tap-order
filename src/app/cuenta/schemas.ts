import { z } from "zod";

// Reglas de validación de los formularios (zod).
// Los mensajes son los que ve el cliente debajo de cada campo.

export const loginSchema = z.object({
  email: z.email("Escribe un correo válido."),
  password: z.string().min(1, "Escribe tu contraseña."),
});

export const signupSchema = z
  .object({
    name: z.string().trim().min(2, "Escribe tu nombre."),
    email: z.email("Escribe un correo válido."),
    password: z
      .string()
      .min(8, "La contraseña debe tener al menos 8 caracteres."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Las contraseñas no coinciden.",
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type SignupValues = z.infer<typeof signupSchema>;
