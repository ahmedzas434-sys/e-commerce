import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/shared/services/apiClient";
import type { Product } from "@/shared/types/product";
import { CATALOG_STALE_TIME, queryKeys } from "@/shared/utils/queryKeys";

export function useProduct(id: string) {
  return useQuery({
    queryKey: queryKeys.product(id),
    queryFn: async ({ signal }) => {
      const { data } = await apiClient.get<{ data: Product }>(
        `/products/${id}`,
        { signal },
      );
      return data.data;
    },
    staleTime: CATALOG_STALE_TIME,
  });
}
