import { useQuery } from "@tanstack/react-query";
import { fetchAllPages } from "@/shared/services/apiClient";
import type { Subcategory } from "@/shared/types/category";
import { CATALOG_STALE_TIME, queryKeys } from "@/shared/utils/queryKeys";

/**
 * The API returns every subcategory whatever the category, so we cache the full
 * list once and `select` keeps those of one category. Without a category it keeps them all.
 */
export function useSubcategories(categoryId?: string, enabled = true) {
  return useQuery({
    queryKey: queryKeys.subcategories,
    queryFn: ({ signal }) =>
      fetchAllPages<Subcategory>("/subcategories", {}, signal),
    select: (subcategories) =>
      subcategories.filter(
        ({ category }) => !categoryId || category === categoryId,
      ),
    staleTime: CATALOG_STALE_TIME,
    enabled,
  });
}
