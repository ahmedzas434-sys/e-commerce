import { useQuery } from "@tanstack/react-query";
import { fetchAllPages } from "@/shared/services/apiClient";
import type { Product, ProductFilters } from "@/shared/types/product";
import { CATALOG_STALE_TIME, queryKeys } from "@/shared/utils/queryKeys";

/** All products, or only those of one category and/or brand. */
export function useProducts(filters: ProductFilters = {}) {
  return useQuery({
    queryKey: queryKeys.products(filters),
    queryFn: ({ signal }) =>
      fetchAllPages<Product>(
        "/products",
        { "category[in]": filters.category, brand: filters.brand },
        signal,
      ),
    staleTime: CATALOG_STALE_TIME,
  });
}
