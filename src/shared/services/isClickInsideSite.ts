import "server-only";

import { headers } from "next/headers";

/**
 * True when a link inside the site asks for the page, and false when the
 * browser opens or refreshes it. Only the second one can get a 404 status.
 */
export async function isClickInsideSite() {
  return (await headers()).get("sec-fetch-dest") === "empty";
}
