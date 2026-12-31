/**
 * The address of this site, from SITE_URL. Links in previews and in the sitemap
 * must be complete, so a wrong address would break them without any message.
 * That is why only development may use localhost by itself.
 */
export function getSiteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL;
  if (process.env.NODE_ENV === "development") return "http://localhost:3000";
  throw new Error("SITE_URL is missing. See .env.example.");
}
