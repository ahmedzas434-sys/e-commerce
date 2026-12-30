import z from "zod";
import { phoneSchema } from "./auth";

/** The API accepts anything here, so these checks are the only ones. */
export const addressSchema = z.object({
  details: z
    .string()
    .trim()
    .min(5, { error: "Please enter your street, building and flat" })
    .max(200, { error: "The address can have 200 characters at most" }),
  city: z
    .string()
    .trim()
    .min(2, { error: "Please enter your city" })
    .max(50, { error: "The city can have 50 characters at most" }),
  phone: phoneSchema,
});
