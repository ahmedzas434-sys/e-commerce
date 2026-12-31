import * as z from "zod";
import { signUpSchema } from "@/shared/schemas/auth";

/** The same email rules as Sign Up. */
export const emailFormSchema = z.object({ email: signUpSchema.shape.email });

export const codeFormSchema = z.object({
  code: z
    .string()
    // People often copy the code with spaces around or inside it.
    .transform((code) => code.replace(/\s/g, ""))
    .pipe(
      z
        .string()
        .min(1, { error: "Please enter the code" })
        .regex(/^[0-9]*$/, { error: "The code has only numbers" }),
    ),
});
