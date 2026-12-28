import type { Product } from "@/shared/types/product";
import { getPrice } from "@/shared/utils/price";

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

export const DEFAULT_SORT: SortValue = "newest";

// A price here is what the customer pays, so the discount counts.
const comparers: Record<SortValue, (a: Product, b: Product) => number> = {
  newest: (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  "price-asc": (a, b) => getPrice(a).current - getPrice(b).current,
  "price-desc": (a, b) => getPrice(b).current - getPrice(a).current,
  rating: (a, b) => b.ratingsAverage - a.ratingsAverage,
};

/** Returns a new list. The cached one must not change. */
export function sortProducts(products: Product[], sort: SortValue) {
  return [...products].sort(comparers[sort]);
}
