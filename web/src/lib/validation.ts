import { z } from "zod";

// ---- Contact ----
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(80, "Le nom est trop long")
    .regex(/^[A-Za-zÀ-ÿ' -]+$/, "Caractères non autorisés"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Adresse e-mail invalide")
    .max(120, "Adresse e-mail trop longue"),
  subject: z
    .string()
    .trim()
    .min(3, "Sujet trop court")
    .max(120, "Sujet trop long"),
  message: z
    .string()
    .trim()
    .min(10, "Message trop court (10 caractères min.)")
    .max(2000, "Message trop long (2000 caractères max.)"),
  website: z.string().max(0).optional(), // honeypot
});

// ---- Newsletter ----
export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email("Adresse e-mail invalide").max(120),
  website: z.string().max(0).optional(), // honeypot
});

// ---- Waitlist ----
export const waitlistSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email().max(120),
  platform: z.enum(["ios", "android", "both"]),
  website: z.string().max(0).optional(), // honeypot
});

export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type WaitlistInput = z.infer<typeof waitlistSchema>;
