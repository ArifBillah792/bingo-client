import { z } from "zod";

// These checks help the user. The server checks everything again.
const email = z.string().trim().pipe(z.email("Enter a valid email address"));

export const phoneField = z
  .string()
  .trim()
  .regex(/^(\+?88)?01[3-9]\d{8}$/, "Enter a valid phone number, like 01712345678");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password"),
});

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name, at least 2 characters")
    .max(80, "Use at most 80 characters"),
  email,
  phone: phoneField,
  password: z
    .string()
    .min(8, "Use at least 8 characters")
    .max(128, "Use 128 characters or fewer"),
});
