import * as z from "zod";

/** What we remember about the signed-in user. Never the token. */
export const userSchema = z.object({
  name: z.string(),
  email: z.string(),
});

export type User = z.infer<typeof userSchema>;
