import type { Product } from "./product";

// Checked with a real account. The API sends more fields than these.
export type CartItem = {
  _id: string;
  count: number;
  price: number;
  product: Pick<Product, "_id" | "title" | "imageCover">;
};

export type Cart = {
  _id: string;
  products: CartItem[];
  totalCartPrice: number;
};

export type CartResponse = {
  status: string;
  numOfCartItems: number;
  cartId: string;
  data: Cart;
};
