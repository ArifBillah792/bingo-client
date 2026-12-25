import { z } from "zod";
import { phoneField } from "@/lib/auth-schemas";
import { isSlotOver, pickupSlots } from "@/lib/pickup";

// These checks help the user. The server checks everything again.

const weight = z
  .number("Enter a number")
  .max(10000, "Weight can be at most 10000 kg")
  .multipleOf(0.01, "Use at most 2 decimals");

// Inputs give text, so "2.5" becomes 2.5 here
const weightFromText = (rule) =>
  z.string().trim().min(1, "Enter the weight").transform(Number).pipe(rule);

// One category that the operator weighed. 0 means there was nothing to collect.
export const actualWeightSchema = weightFromText(weight.nonnegative("Weight cannot be negative"));

// One chosen category in step 2 of the request form
export const quantitySchema = z.object({
  estimatedWeight: weightFromText(weight.positive("Weight must be above 0")),
  description: z.string().trim().max(300, "Use at most 300 characters"),
  image: z.string(),
});

export const pickupSchema = z
  .object({
    address: z
      .string()
      .trim()
      .min(10, "Write the full address, at least 10 characters")
      .max(200, "Use at most 200 characters"),
    areaId: z.string().min(1, "Choose your area"),
    preferredDate: z.iso.date("Choose a pickup date"),
    preferredSlot: z.enum(pickupSlots, "Choose a time"),
    instructions: z.string().trim().max(500, "Use at most 500 characters"),
  })
  .refine((pickup) => !isSlotOver(pickup.preferredDate, pickup.preferredSlot), {
    path: ["preferredDate"],
    message: "This pickup time has already passed. Choose a later one.",
  });

export const scheduleSchema = z
  .object({ date: z.iso.date("Choose a pickup date"), slot: z.enum(pickupSlots, "Choose a time") })
  .refine((schedule) => !isSlotOver(schedule.date, schedule.slot), {
    path: ["date"],
    message: "This pickup time has already passed. Choose a later one.",
  });

export const phoneSchema = z.object({ phone: phoneField });

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Use at least 2 characters").max(80, "Use at most 80 characters"),
  phone: phoneField,
  image: z.string(),
});

export const assignSchema = z.object({ operatorId: z.string().min(1, "Choose an operator") });

export const rejectSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(5, "Write the reason, at least 5 characters")
    .max(500, "Use at most 500 characters"),
});
