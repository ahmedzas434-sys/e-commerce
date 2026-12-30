import type { Product } from "./product";

// Checked with a real account.
export type WishlistResponse = {
  status: string;
  count: number;
  data: Product[];
};

/** After a change, the API sends only the ids of the saved products. */
export type WishlistChangeResponse = {
  status: string;
  message: string;
  data: string[];
};
