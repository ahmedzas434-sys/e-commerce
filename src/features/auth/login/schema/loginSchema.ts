import * as z from "zod";

export const schema = z.object({
  email: z
    .string()
    .min(1, {
      error: "Email is required",
    })
    .pipe(
      z.email({
        error: "Please enter a valid email",
      }),
    ),

  // Only "not empty": the strong password rules belong to Sign Up.
  password: z.string().min(1, {
    error: "Password is required",
  }),

  keepSignedIn: z.boolean(),
});
