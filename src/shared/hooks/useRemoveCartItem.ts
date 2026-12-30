import { removeCartItemAction } from "@/shared/services/cartActions";
import { useCartMutation } from "./useCartMutation";

export function useRemoveCartItem() {
  return useCartMutation(removeCartItemAction, {
    successMessage: "Removed from your cart.",
  });
}
