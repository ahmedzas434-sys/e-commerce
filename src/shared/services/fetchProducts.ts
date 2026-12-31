import type { Product, ProductFilters } from "@/shared/types/product";
import { fetchAllPages } from "./apiClient";

/** Used by useProducts in the browser and by serverLists.ts on the server. */
export function fetchProducts(
  { category, brand }: ProductFilters,
  signal?: AbortSignal,
) {
  return fetchAllPages<Product>(
    "/products",
    { "category[in]": category, brand },
    signal,
  );
}
