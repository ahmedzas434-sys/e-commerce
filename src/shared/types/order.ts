import type { CartItem } from "./cart";

export type ShippingAddress = {
  details: string;
  phone: string;
  city: string;
};

// The API docs show no sample order, so check these fields against the real
// response when the orders page is built.
export type Order = {
  _id: string;
  cartItems: CartItem[];
  shippingAddress?: ShippingAddress;
  totalOrderPrice: number;
  paymentMethodType: "cash" | "card";
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
};
