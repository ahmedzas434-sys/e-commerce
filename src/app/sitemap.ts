import type { MetadataRoute } from "next";
import { fetchAllPages } from "@/shared/services/apiClient";
import type { Category } from "@/shared/types/category";
import type { Product } from "@/shared/types/product";
import { ROUTES } from "@/shared/utils/routes";
import { getSiteUrl } from "@/shared/utils/siteUrl";

// Seconds. Once an hour the list is read again, so new products appear.
export const revalidate = 3600;

const publicPages = [
  ROUTES.home,
  ROUTES.shop,
  ROUTES.categories,
  ROUTES.brands,
  ROUTES.contact,
  ROUTES.terms,
  ROUTES.privacyPolicy,
];

/** The list of public pages for search engines, at /sitemap.xml. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fullUrl = (path: string) => new URL(path, getSiteUrl()).href;

  // When the API is down, the fixed pages are still there.
  const [categories, products] = await Promise.all([
    fetchAllPages<Category>("/categories").catch(() => []),
    fetchAllPages<Product>("/products").catch(() => []),
  ]);

  return [
    ...publicPages.map((path) => ({ url: fullUrl(path) })),
    ...categories.map(({ _id }) => ({ url: fullUrl(ROUTES.category(_id)) })),
    ...products.map(({ _id, updatedAt }) => ({
      url: fullUrl(ROUTES.product(_id)),
      lastModified: updatedAt,
    })),
  ];
}
