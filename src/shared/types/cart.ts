import type { Product } from "./product";

// Checked with a real account. The API sends more fields than these.
export type CartItem = {
  _id: string;
  count: number;
  /** Price of one unit. */
  price: number;
  /** Its quantity is the stock, not the number in the cart. */
  product: Pick<
    Product,
    "_id" | "title" | "imageCover" | "quantity" | "category"
  >;
};

export type Cart = {
  /** Missing while the cart is empty. */
  _id?: string;
  products: CartItem[];
  totalCartPrice: number;
};

export type CartResponse = {
  status: string;
  /** Counts different products. For all units, use getCartCount(). */
  numOfCartItems: number;
  /** Missing while the cart is empty. */
  cartId?: string;
  data: Cart;
};
