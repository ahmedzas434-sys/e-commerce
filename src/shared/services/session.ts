import "server-only";

import { cookies } from "next/headers";
import * as z from "zod";
import { userSchema, type User } from "@/shared/schemas/userSchema";

const TOKEN_COOKIE = "token";
const USER_COOKIE = "user";
const THIRTY_DAYS = 30 * 24 * 60 * 60;

/** The user cookie also remembers the "Keep me signed in" choice. */
const userCookieSchema = userSchema.extend({
  // Cookies from before this field existed do not have it.
  keepSignedIn: z.boolean().default(true),
});

function getCookieOptions(keepSignedIn: boolean) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    // Without maxAge, the browser deletes the cookie when it closes.
    maxAge: keepSignedIn ? THIRTY_DAYS : undefined,
  } as const;
}

async function saveUserCookie(user: User, keepSignedIn: boolean) {
  (await cookies()).set(
    USER_COOKIE,
    JSON.stringify({ ...user, keepSignedIn }),
    getCookieOptions(keepSignedIn),
  );
}

async function readUserCookie() {
  const savedUser = (await cookies()).get(USER_COOKIE)?.value;
  if (!savedUser) return null;

  try {
    return userCookieSchema.parse(JSON.parse(savedUser));
  } catch {
    // Somebody changed the cookie by hand: treat it as signed out.
    return null;
  }
}

/** Saves the login in two cookies that browser code cannot read. */
export async function saveSession(
  token: string,
  user: User,
  keepSignedIn: boolean,
) {
  const cookieStore = await cookies();
  cookieStore.set(TOKEN_COOKIE, token, getCookieOptions(keepSignedIn));
  await saveUserCookie(user, keepSignedIn);
}

/** After a profile change: new details, and the token stays as it is. */
export async function updateSessionUser(user: User) {
  const saved = await readUserCookie();
  await saveUserCookie(user, saved?.keepSignedIn ?? false);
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
  const user = await readUserCookie();
  if (!user || !(await getToken())) return null;
  return { name: user.name, email: user.email };
}
