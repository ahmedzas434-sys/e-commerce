import type { ProductFilters } from "@/shared/types/product";

/** Products, categories and brands stay fresh for 5 minutes. */
export const CATALOG_STALE_TIME = 5 * 60 * 1000;

export const queryKeys = {
  products: (filters: ProductFilters) => ["products", "list", filters] as const,
  product: (id: string) => ["products", "detail", id] as const,
  reviews: (productId: string) => ["products", "reviews", productId] as const,
  categories: ["categories"] as const,
  subcategories: ["subcategories"] as const,
  brands: ["brands"] as const,

  // Data of the signed-in user. The shared "private" start lets logout remove
  // all of it at once.
  private: ["private"] as const,
  cart: ["private", "cart"] as const,
  /** Names the "add to cart" of one product, to notice a double click. */
  addToCart: (productId: string) => ["private", "cart", productId] as const,
  wishlist: ["private", "wishlist"] as const,
  addresses: ["private", "addresses"] as const,
  /** Names the saving of the address form, to notice a double click. */
  saveAddress: ["private", "addresses", "save"] as const,
  orders: ["private", "orders"] as const,
  account: ["private", "account"] as const,
};
