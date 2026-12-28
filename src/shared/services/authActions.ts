"use server";

import type { ActionResult } from "@/shared/types/api";
import { clearSession } from "./session";

export async function logoutAction(): Promise<ActionResult<null>> {
  await clearSession();
  return { ok: true, data: null };
}
