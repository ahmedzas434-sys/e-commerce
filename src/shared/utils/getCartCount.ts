import type { CartResponse } from "@/shared/types/cart";

/** All units in the cart: 2 shirts and 1 bag give 3. */
export function getCartCount(cart: CartResponse) {
  return cart.data.products.reduce((sum, item) => sum + item.count, 0);
}
