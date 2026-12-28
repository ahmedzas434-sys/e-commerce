import { ROUTES } from "./routes";

// Any address works here: it only tells us if the path stays on the same site.
const SITE = "http://this-site.invalid";

/**
 * The page to open after login. The value comes from the URL, so anyone can
 * write a link to another site in it. Everything unsafe becomes Home.
 */
export function getSafePath(value: string | string[] | undefined) {
  if (typeof value !== "string" || !value.startsWith("/")) return ROUTES.home;

  try {
    const { origin, pathname, search, hash } = new URL(value, SITE);
    // Browsers read a path that starts with // as the address of another site.
    if (origin !== SITE || pathname.startsWith("//")) return ROUTES.home;
    return pathname + search + hash;
  } catch {
    return ROUTES.home;
  }
}
