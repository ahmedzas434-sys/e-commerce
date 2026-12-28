import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/shared/services/session";
import { ROUTES } from "@/shared/utils/routes";

/**
 * Runs on the server before the pages listed in `matcher` below. It only reads
 * the cookies. Whether the token is still valid is checked by the API, each
 * time serverApi sends it.
 */
export async function proxy(request: NextRequest) {
  // Server actions are POST requests. They check the session themselves.
  if (request.method === "POST") return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  const isAuthPage = pathname === ROUTES.login || pathname === ROUTES.signUp;
  const user = await getSessionUser();

  if (isAuthPage && user) {
    return NextResponse.redirect(new URL(ROUTES.home, request.url));
  }
  if (!isAuthPage && !user) {
    const login = ROUTES.loginAndReturn(pathname + search);
    return NextResponse.redirect(new URL(login, request.url));
  }
  return NextResponse.next();
}

// Next.js reads this at build time, so the paths cannot come from ROUTES.
export const config = {
  matcher: [
    "/Login",
    "/SignUp",
    // These need an account:
    "/Profile/:path*",
    "/MyOrders/:path*",
    "/Checkout/:path*",
  ],
};
