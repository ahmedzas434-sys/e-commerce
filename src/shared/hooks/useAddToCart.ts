import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { addToCartAction } from "@/shared/services/cartActions";
import { useAppSelector } from "@/shared/store/hooks";
import { queryKeys } from "@/shared/utils/queryKeys";
import { ROUTES } from "@/shared/utils/routes";
import { useCartMutation } from "./useCartMutation";

/** Adds one product to the cart. Visitors go to Login and then come back. */
export function useAddToCart(productId: string) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);
  const mutationKey = queryKeys.addToCart(productId);
  const { mutate, isPending } = useCartMutation(addToCartAction, {
    mutationKey,
    successMessage: "Added to your cart.",
  });

  function addToCart(quantity = 1, onAdded?: () => void) {
    if (!isSignedIn) {
      const { pathname, search } = window.location;
      router.push(ROUTES.loginAndReturn(pathname + search));
      return;
    }
    // A double click can be faster than the disabled button.
    if (queryClient.isMutating({ mutationKey }) > 0) return;
    mutate({ productId, quantity }, { onSuccess: onAdded });
  }

  return { addToCart, isAdding: isPending };
}
