"use server";

import { isAxiosError } from "axios";
import type { User } from "@/shared/schemas/userSchema";
import { apiClient } from "@/shared/services/apiClient";
import { saveSession } from "@/shared/services/session";
import type { ActionResult } from "@/shared/types/api";
import { schema } from "../schema/loginSchema";
import type { loginSchemaType, SignInResponse } from "../type/loginType";

export async function loginAction(
  values: loginSchemaType,
): Promise<ActionResult<User>> {
  // The form checks this too, but anyone can call a server action directly.
  const input = schema.safeParse(values);
  if (!input.success) {
    return { ok: false, message: "Please check your input and try again." };
  }

  const { email, password, keepSignedIn } = input.data;

  try {
    const { data } = await apiClient.post<SignInResponse>("/auth/signin", {
      email,
      password,
    });
    const user = { name: data.user.name, email: data.user.email };
    await saveSession(data.token, user, keepSignedIn);

    // The token is not returned, so browser code never sees it.
    return { ok: true, data: user };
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
