import {
  useMutation,
  useQueryClient,
  type MutationKey,
} from "@tanstack/react-query";
import { toast } from "sonner";
import type { ActionResult } from "@/shared/types/api";
import type { CartResponse } from "@/shared/types/cart";
import { queryKeys } from "@/shared/utils/queryKeys";
import { SessionExpiredError, unwrapAction } from "@/shared/utils/unwrapAction";

type Options = { successMessage?: string; mutationKey?: MutationKey };

/**
 * What every change of the cart has in common. The action returns the new
 * cart, and we put it where useCart reads it. So the header and the cart page
 * change together, without another request.
 */
export function useCartMutation<Variables>(
  action: (variables: Variables) => Promise<ActionResult<CartResponse>>,
  { successMessage, mutationKey = queryKeys.cart }: Options = {},
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey,
    // Mutations with the same scope wait for each other: one change at a time.
    scope: { id: "cart" },
    mutationFn: (variables: Variables) => unwrapAction(action(variables)),
    onSuccess: async (cart) => {
      // A cart that is still loading is older than this one.
      await queryClient.cancelQueries({ queryKey: queryKeys.cart });
      queryClient.setQueryData(queryKeys.cart, cart);
      if (successMessage) toast.success(successMessage);
    },
    onError: (error) => {
      // Providers.tsx already shows the message and opens Login.
      if (error instanceof SessionExpiredError) return;
      toast.error(error.message);
      // Something may have changed anyway, so read the real cart again.
      queryClient.invalidateQueries({ queryKey: queryKeys.cart });
    },
  });
}
