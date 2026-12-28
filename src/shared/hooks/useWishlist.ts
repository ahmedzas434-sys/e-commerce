import { useQuery } from "@tanstack/react-query";
import { getWishlistAction } from "@/shared/services/wishlistActions";
import { useAppSelector } from "@/shared/store/hooks";
import { queryKeys } from "@/shared/utils/queryKeys";
import { unwrapAction } from "@/shared/utils/unwrapAction";

export function useWishlist() {
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);

  return useQuery({
    queryKey: queryKeys.wishlist,
    queryFn: () => unwrapAction(getWishlistAction()),
    enabled: isSignedIn,
  });
}
