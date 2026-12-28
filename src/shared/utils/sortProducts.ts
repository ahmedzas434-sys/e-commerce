import type { Product } from "@/shared/types/product";
import { getPrice } from "@/shared/utils/price";

export type ProductSort =
  "newest" | "price-asc" | "price-desc" | "rating" | "name-asc" | "name-desc";

// A price here is what the customer pays, so the discount counts.
const comparers: Record<ProductSort, (a: Product, b: Product) => number> = {
  newest: (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  "price-asc": (a, b) => getPrice(a).current - getPrice(b).current,
  "price-desc": (a, b) => getPrice(b).current - getPrice(a).current,
  rating: (a, b) => b.ratingsAverage - a.ratingsAverage,
  "name-asc": (a, b) => a.title.localeCompare(b.title, "en"),
  "name-desc": (a, b) => b.title.localeCompare(a.title, "en"),
};

/** Returns a new list. The cached one must not change. */
export function sortProducts(products: Product[], sort: ProductSort) {
  return [...products].sort(comparers[sort]);
}
