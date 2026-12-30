import { useQuery } from "@tanstack/react-query";
import { useAppSelector } from "@/shared/store/hooks";
import { queryKeys } from "@/shared/utils/queryKeys";
import { unwrapAction } from "@/shared/utils/unwrapAction";
import { getOrdersAction } from "../services/ordersActions";

export function useOrders() {
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);

  return useQuery({
    queryKey: queryKeys.orders,
    queryFn: () => unwrapAction(getOrdersAction()),
    enabled: isSignedIn,
    // The store changes "paid" and "delivered", so look again on every visit.
    staleTime: 0,
  });
}
