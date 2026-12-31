import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/shared/services/fetchProducts";
import type { ProductFilters } from "@/shared/types/product";
import { CATALOG_STALE_TIME, queryKeys } from "@/shared/utils/queryKeys";

/** All products, or only those of one category and/or brand. */
export function useProducts(filters: ProductFilters = {}) {
  return useQuery({
    queryKey: queryKeys.products(filters),
    queryFn: ({ signal }) => fetchProducts(filters, signal),
    staleTime: CATALOG_STALE_TIME,
  });
}
