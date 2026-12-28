import { useQuery } from "@tanstack/react-query";
import { fetchAllPages } from "@/shared/services/apiClient";
import type { Brand } from "@/shared/types/brand";
import { CATALOG_STALE_TIME, queryKeys } from "@/shared/utils/queryKeys";

export function useBrands(enabled = true) {
  return useQuery({
    queryKey: queryKeys.brands,
    queryFn: ({ signal }) => fetchAllPages<Brand>("/brands", {}, signal),
    staleTime: CATALOG_STALE_TIME,
    enabled,
  });
}
