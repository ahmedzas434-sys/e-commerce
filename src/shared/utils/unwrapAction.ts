import type { ActionResult } from "@/shared/types/api";

/** The API refused the token. Providers.tsx signs the user out when it sees it. */
export class SessionExpiredError extends Error {}

/** Turns `ok: false` into an error, so TanStack Query sees the failure. */
export async function unwrapAction<T>(action: Promise<ActionResult<T>>) {
  const result = await action;
  if (result.ok) return result.data;
  if (result.sessionExpired) throw new SessionExpiredError(result.message);
  throw new Error(result.message);
}
