import type { Brand } from "./brand";
import type { Category, Subcategory } from "./category";

export type Product = {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  /** Missing or 0 means no discount. Read prices with getPrice(). */
  priceAfterDiscount?: number;
  imageCover: string;
  images: string[];
  /** Items left in stock. */
  quantity: number;
  sold: number;
  ratingsAverage: number;
  ratingsQuantity: number;
  category: Category;
  subcategory: Subcategory[];
  brand: Brand;
  createdAt: string;
  updatedAt: string;
};

export type ProductFilters = {
  category?: string;
  brand?: string;
};
