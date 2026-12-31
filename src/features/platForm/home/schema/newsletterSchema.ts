import * as z from "zod";

export const newsletterSchema = z.object({
  email: z
    .string()
    .min(1, { error: "Email is required" })
    .pipe(z.email({ error: "Please enter a valid email" })),
});
