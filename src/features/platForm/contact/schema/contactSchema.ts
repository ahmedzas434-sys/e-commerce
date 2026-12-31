import * as z from "zod";
import { signUpSchema } from "@/shared/schemas/auth";

export const SUBJECTS = [
  "General Inquiry",
  "Order Support",
  "Shipping Question",
  "Returns & Refunds",
  "Product Information",
  "Feedback & Suggestions",
  "Other",
];

export const contactSchema = z.object({
  // The same rules as Sign Up.
  name: signUpSchema.shape.name,
  email: signUpSchema.shape.email,
  subject: z.string().min(1, { error: "Please select a subject" }),
  message: z
    .string()
    .trim()
    .min(10, { error: "Please write at least 10 characters" })
    .max(1000, { error: "The message can have 1000 characters at most" }),
});
