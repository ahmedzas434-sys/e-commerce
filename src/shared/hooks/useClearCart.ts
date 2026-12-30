import { clearCartAction } from "@/shared/services/cartActions";
import { useCartMutation } from "./useCartMutation";

export function useClearCart() {
  return useCartMutation(clearCartAction, {
    successMessage: "Your cart is now empty.",
  });
}
