import type { Product } from "./product";

export type ShippingAddress = {
  details: string;
  phone: string;
  city: string;
};

export type OrderItem = {
  _id: string;
  count: number;
  /** Price of one unit when it was ordered. */
  price: number;
  /** Null when the product was deleted from the store. */
  product: Pick<Product, "_id" | "title" | "imageCover"> | null;
};

// Checked with a real account. The API sends more fields than these.
export type Order = {
  _id: string;
  /** The short number we show to the customer. */
  id: number;
  cartItems: OrderItem[];
  shippingAddress?: ShippingAddress;
  totalOrderPrice: number;
  paymentMethodType: "cash" | "card";
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
};
