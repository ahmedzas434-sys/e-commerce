import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/shared/utils/siteUrl";

/**
 * Nothing is blocked here on purpose: a search engine must be able to open a
 * private page to read its "noindex". See isHidden in pageMetadata.ts.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", getSiteUrl()).href,
  };
}
