"use server";

import { isAxiosError } from "axios";
import { apiClient } from "@/shared/services/apiClient";
import { signUpSchema } from "@/shared/schemas/auth";
import type { ActionResult } from "@/shared/types/api";
import type { signUpSchemaType } from "../types/signUpTypes";

export async function signUpAction(
  values: signUpSchemaType,
): Promise<ActionResult<null>> {
  // The form checks this too, but anyone can call a server action directly.
  const input = signUpSchema.safeParse(values);
  if (!input.success) {
    return { ok: false, message: "Please check your input and try again." };
  }

  const { name, email, password, rePassword, phone } = input.data;

  try {
    await apiClient.post("/auth/signup", {
      name,
      email,
      password,
      rePassword,
      phone,
    });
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
