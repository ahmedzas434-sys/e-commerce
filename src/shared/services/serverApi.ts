import "server-only";

import { isAxiosError, type AxiosRequestConfig } from "axios";
import type { ActionResult } from "@/shared/types/api";
import { apiClient } from "./apiClient";
import { clearSession, getToken } from "./session";

const SESSION_EXPIRED = {
  ok: false,
  message: "Your session has expired. Please sign in again.",
  sessionExpired: true,
} as const;

/** Sends a request as the signed-in user. Call it only from server actions. */
export async function serverApi<T>(
  config: AxiosRequestConfig,
): Promise<ActionResult<T>> {
  const token = await getToken();
  if (!token) return SESSION_EXPIRED;

  try {
    const { data } = await apiClient.request<T>({
      ...config,
      headers: { ...config.headers, token },
    });
    return { ok: true, data };
  } catch (error) {
    // 401 means the API refuses this token, so the cookies are useless now.
    if (isAxiosError(error) && error.response?.status === 401) {
      await clearSession();
      return SESSION_EXPIRED;
    }

    // apiClient already made the message of API errors readable.
    return {
      ok: false,
      message: isAxiosError(error)
        ? error.message
        : "Something went wrong. Please try again later.",
      status: isAxiosError(error) ? error.response?.status : undefined,
    };
  }
}
