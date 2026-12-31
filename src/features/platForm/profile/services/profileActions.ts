"use server";

import type { User } from "@/shared/schemas/userSchema";
import { serverApi } from "@/shared/services/serverApi";
import { clearSession, updateSessionUser } from "@/shared/services/session";
import type { ActionResult } from "@/shared/types/api";
import {
  changePasswordSchema,
  profileChangesSchema,
  type Account,
  type ChangePassword,
  type ProfileChanges,
} from "../schema/profileSchema";

type ApiUser = User & { _id: string; role: string; phone?: string };

export async function getAccountAction(): Promise<ActionResult<Account>> {
  const result = await serverApi<{ data: ApiUser }>({ url: "/users/getMe" });
  if (!result.ok) return result;

  // The API also sends the password hash. Only these may leave the server.
  const { _id: id, role, name, email, phone = "" } = result.data.data;
  return { ok: true, data: { id, role, name, email, phone } };
}

export async function updateProfileAction(
  changes: ProfileChanges,
): Promise<ActionResult<User>> {
  // The form checks this too, but anyone can call a server action directly.
  const input = profileChangesSchema.safeParse(changes);
  if (!input.success) {
    return { ok: false, message: input.error.issues[0].message };
  }

  const result = await serverApi<{ user: User }>({
    method: "PUT",
    url: "/users/updateMe/",
    data: input.data,
  });
  if (!result.ok) return result;

  const { name, email } = result.data.user;
  // The header reads this cookie after a refresh.
  await updateSessionUser({ name, email });
  return { ok: true, data: { name, email } };
}

export async function changePasswordAction(
  values: ChangePassword,
): Promise<ActionResult<null>> {
  const input = changePasswordSchema.safeParse(values);
  if (!input.success) {
    return { ok: false, message: input.error.issues[0].message };
  }

  const result = await serverApi<unknown>({
    method: "PUT",
    url: "/users/changeMyPassword",
    data: input.data,
  });
  if (!result.ok) return result;

  // The API refuses the old token now. It also sends a new one, but we drop
  // it: the user signs in again with the new password.
  await clearSession();
  return { ok: true, data: null };
}
