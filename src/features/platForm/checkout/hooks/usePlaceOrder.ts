import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { queryKeys } from "@/shared/utils/queryKeys";
import { ROUTES } from "@/shared/utils/routes";
import { unwrapAction } from "@/shared/utils/unwrapAction";
import type { CheckoutValues } from "../schema/checkoutSchema";
import { placeOrderAction } from "../services/checkoutActions";

/** Cash: opens My Orders. Card: opens the payment page. */
export function usePlaceOrder() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const mutationKey = queryKeys.orders;

  const mutation = useMutation({
    mutationKey,
    mutationFn: (values: CheckoutValues) =>
      unwrapAction(placeOrderAction(values)),
    onSuccess: ({ paymentUrl, isAddressSaved }) => {
      if (paymentUrl) {
        window.location.assign(paymentUrl);
        return;
      }
      // replace: the Back button must not lead to a finished checkout.
      // My Orders shows the success message.
      router.replace(ROUTES.ordersPlaced);
      if (!isAddressSaved) toast.error("We couldn't save your address.");
      // The API emptied the cart. Read it again, so the badge follows.
      queryClient.invalidateQueries({ queryKey: queryKeys.cart });
      // Forget the old list, so My Orders never shows it without this order.
      queryClient.removeQueries({ queryKey: queryKeys.orders });
      queryClient.invalidateQueries({ queryKey: queryKeys.addresses });
    },
    // The cart may be the reason, so show the newest one.
    onError: () => queryClient.invalidateQueries({ queryKey: queryKeys.cart }),
  });

  function placeOrder(values: CheckoutValues) {
    // A double click can be faster than the disabled button.
    if (queryClient.isMutating({ mutationKey }) > 0) return;
    mutation.mutate(values);
  }

  return {
    placeOrder,
    isPlacing: mutation.isPending,
    /** The cash order exists, and My Orders is opening. */
    isPlaced: mutation.data?.paymentUrl === null,
    error: mutation.error,
  };
}
