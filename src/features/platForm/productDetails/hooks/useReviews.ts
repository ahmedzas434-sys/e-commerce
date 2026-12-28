import { useQuery } from "@tanstack/react-query";
import { fetchAllPages } from "@/shared/services/apiClient";
import type { Review } from "@/shared/types/review";
import { CATALOG_STALE_TIME, queryKeys } from "@/shared/utils/queryKeys";

export function useReviews(productId: string) {
  return useQuery({
    queryKey: queryKeys.reviews(productId),
    queryFn: ({ signal }) =>
      fetchAllPages<Review>(`/products/${productId}/reviews`, {}, signal),
    staleTime: CATALOG_STALE_TIME,
  });
}
