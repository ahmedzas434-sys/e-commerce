"use server";

import { isAxiosError } from "axios";
import * as z from "zod";
import { passwordSchema, signUpSchema } from "@/shared/schemas/auth";
import { apiClient } from "@/shared/services/apiClient";
import type { ActionResult } from "@/shared/types/api";

const inputSchema = z.object({
  email: signUpSchema.shape.email,
  newPassword: passwordSchema,
});

export async function resetPasswordAction(
  values: z.infer<typeof inputSchema>,
): Promise<ActionResult<null>> {
  // The form checks this too, but anyone can call a server action directly.
  const input = inputSchema.safeParse(values);
  if (!input.success) {
    return { ok: false, message: "Please check your input and try again." };
  }

  try {
    // The API refuses an email whose code was not verified in step 2.
    await apiClient.put("/auth/resetPassword", input.data);
    // The API may answer with a token. We drop it: the user signs in again.
    return { ok: true, data: null };
  } catch (error) {
    // apiClient already made the message of API errors readable.
    return {
      ok: false,
      message: isAxiosError(error)
        ? error.message
        : "Something went wrong. Please try again later.",
    };
  }
}
