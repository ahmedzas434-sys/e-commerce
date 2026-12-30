import { updateCartItemAction } from "@/shared/services/cartActions";
import { useCartMutation } from "./useCartMutation";

export function useUpdateCartItem() {
  return useCartMutation(updateCartItemAction);
}
