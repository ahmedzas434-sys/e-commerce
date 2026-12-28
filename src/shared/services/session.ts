import "server-only";

import { cookies } from "next/headers";
import { userSchema, type User } from "@/shared/schemas/userSchema";

const TOKEN_COOKIE = "token";
const USER_COOKIE = "user";
const THIRTY_DAYS = 30 * 24 * 60 * 60;

/** Saves the login in two cookies that browser code cannot read. */
export async function saveSession(
  token: string,
  user: User,
  keepSignedIn: boolean,
) {
  const cookieStore = await cookies();
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    // Without maxAge, the browser deletes the cookie when it closes.
    maxAge: keepSignedIn ? THIRTY_DAYS : undefined,
  } as const;

  cookieStore.set(TOKEN_COOKIE, token, options);
  cookieStore.set(USER_COOKIE, JSON.stringify(user), options);
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_COOKIE);
  cookieStore.delete(USER_COOKIE);
}

export async function getToken() {
  return (await cookies()).get(TOKEN_COOKIE)?.value;
}

/** The signed-in user, or null. Used to fill Redux again after a refresh. */
export async function getSessionUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const savedUser = cookieStore.get(USER_COOKIE)?.value;
  if (!savedUser || !cookieStore.has(TOKEN_COOKIE)) return null;

  try {
    return userSchema.parse(JSON.parse(savedUser));
  } catch {
    // Somebody changed the cookie by hand: treat it as signed out.
    return null;
  }
}
