import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Adresse email invalide"),
  password: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});

export const loginSchema = z.object({
  email: z.string().email("Adresse email invalide"),
  password: z.string().min(1, "Le mot de passe est requis"),
});

export const reportSchema = z.object({
  description: z
    .string()
    .min(20, "La description doit contenir au moins 20 caractères"),
  type: z.enum([
    "CYBERSTALKING",
    "THREATS",
    "HATE_SPEECH",
    "DOXXING",
    "IMPERSONATION",
    "SEXUAL_HARASSMENT",
    "BULLYING",
    "OTHER",
  ]),
  urgency: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),
  /** Saisi en radio HTML puis converti en booléen via setValueAs dans le formulaire. */
  isAnonymous: z.boolean(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ReportInput = z.infer<typeof reportSchema>;
