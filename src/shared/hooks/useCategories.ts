import { useQuery } from "@tanstack/react-query";
import { fetchAllPages } from "@/shared/services/apiClient";
import type { Category } from "@/shared/types/category";
import { CATALOG_STALE_TIME, queryKeys } from "@/shared/utils/queryKeys";

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: ({ signal }) => fetchAllPages<Category>("/categories", {}, signal),
    staleTime: CATALOG_STALE_TIME,
  });
}
