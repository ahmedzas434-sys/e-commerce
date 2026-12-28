import { useQuery } from "@tanstack/react-query";
import { getCartAction } from "@/shared/services/cartActions";
import { useAppSelector } from "@/shared/store/hooks";
import { queryKeys } from "@/shared/utils/queryKeys";
import { unwrapAction } from "@/shared/utils/unwrapAction";

export function useCart() {
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);

  return useQuery({
    queryKey: queryKeys.cart,
    queryFn: () => unwrapAction(getCartAction()),
    enabled: isSignedIn,
  });
}
