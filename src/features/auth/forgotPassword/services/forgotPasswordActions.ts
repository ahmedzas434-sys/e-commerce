"use server";

import { isAxiosError } from "axios";
import { apiClient } from "@/shared/services/apiClient";
import type { ActionResult } from "@/shared/types/api";
import {
  codeFormSchema,
  emailFormSchema,
} from "../schema/forgotPasswordSchema";

async function post(url: string, body: object): Promise<ActionResult<null>> {
  try {
    await apiClient.post(url, body);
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

// The forms check the values too, but anyone can call a server action directly.

/** Step 1: the API sends a code to this email. */
export async function sendResetCodeAction(
  email: string,
): Promise<ActionResult<null>> {
  const input = emailFormSchema.safeParse({ email });
  if (!input.success) {
    return { ok: false, message: "Please enter a valid email." };
  }
  return post("/auth/forgotPasswords", { email: input.data.email });
}

/** Step 2: the API checks the code from the email. */
export async function verifyResetCodeAction(
  code: string,
): Promise<ActionResult<null>> {
  const input = codeFormSchema.safeParse({ code });
  if (!input.success) {
    return { ok: false, message: "Please enter a valid code." };
  }
  return post("/auth/verifyResetCode", { resetCode: input.data.code });
}
