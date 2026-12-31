import * as z from "zod";
import { passwordSchema, signUpSchema } from "@/shared/schemas/auth";

// The same rules as Sign Up.
const { name, email, phone } = signUpSchema.shape;

export const profileSchema = z.object({ name, email, phone });

/** Only the fields that changed. */
export const profileChangesSchema = profileSchema.partial();

export const changePasswordSchema = z
  .object({
    // No rules here: an old password may be weaker than we want today.
    currentPassword: z
      .string()
      .min(1, { error: "Please enter your current password" }),
    password: passwordSchema,
    rePassword: z.string().min(1, { error: "Please confirm your password" }),
  })
  .refine((data) => data.rePassword === data.password, {
    error: "Passwords do not match",
    path: ["rePassword"],
    // Without this, Zod compares them only once the other fields are correct.
    when: () => true,
  });

export type Profile = z.infer<typeof profileSchema>;
/** The profile, and what the user can only read. */
export type Account = Profile & { id: string; role: string };
export type ProfileChanges = z.infer<typeof profileChangesSchema>;
export type ChangePassword = z.infer<typeof changePasswordSchema>;
