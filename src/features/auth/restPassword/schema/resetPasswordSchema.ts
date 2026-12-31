import * as z from "zod";
import { passwordSchema } from "@/shared/schemas/auth";

/** The same password rules as Sign Up. */
export const resetPasswordSchema = z
  .object({
    newPassword: passwordSchema,
    rePassword: z.string().min(1, { error: "Please confirm your password" }),
  })
  .refine((data) => data.rePassword === data.newPassword, {
    error: "Passwords do not match",
    path: ["rePassword"],
    // Without this, Zod compares them only once the other fields are correct.
    when: () => true,
  });
