import type { Product } from "./product";

// Checked with a real account.
export type WishlistResponse = {
  status: string;
  count: number;
  data: Product[];
};
