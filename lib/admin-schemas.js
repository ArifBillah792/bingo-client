import { z } from "zod";
import { registerSchema } from "@/lib/auth-schemas";

// These checks help the admin. The server checks everything again.
const text = (label, min, max) =>
  z
    .string()
    .trim()
    .min(min, `${label} needs at least ${min} characters`)
    .max(max, `${label} can have at most ${max} characters`);

// A form always gives text, so "true" becomes true here
const isActive = z.enum(["true", "false"]).transform((value) => value === "true");

export const categorySchema = z.object({
  name: text("Name", 2, 60),
  description: text("Description", 10, 500),
  image: z.string().min(1, "Upload an image"),
  // "Bottles, Boxes" becomes ["Bottles", "Boxes"]
  acceptedExamples: z
    .string()
    .transform((value) => value.split(",").map((part) => part.trim()).filter(Boolean))
    .pipe(
      z
        .array(z.string().max(60, "Each example can have at most 60 characters"))
        .min(1, "Add at least one example")
        .max(20, "Add at most 20 examples")
    ),
  pricePerKg: z.coerce
    .number("Enter a price")
    .positive("Price must be above 0")
    .max(100000, "Price can be at most 100000")
    .multipleOf(0.01, "Use at most 2 decimals"),
  isActive,
});

export const areaSchema = z.object({
  name: text("Area name", 2, 60),
  city: text("City or district", 2, 60),
  description: text("Description", 10, 300),
  isActive,
});

// Same email, phone and password rules as the register form
export const operatorSchema = registerSchema.extend({
  name: text("Full name", 2, 80),
  isActive,
});

// The password is set only when the operator is created
export const editOperatorSchema = operatorSchema.omit({ password: true, isActive: true });

// The admin writes the new password twice, because a typing mistake locks the operator out
export const newPasswordSchema = registerSchema
  .pick({ password: true })
  .extend({ repeat: z.string() })
  .refine(({ password, repeat }) => password === repeat, {
    path: ["repeat"],
    message: "The two passwords are not the same",
  });

export const recyclingCenterSchema = z.object({
  name: text("Name", 2, 80),
  address: text("Address", 5, 200),
  contact: text("Contact", 5, 100),
  isActive,
});
