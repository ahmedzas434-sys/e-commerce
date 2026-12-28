import type { Product } from "@/shared/types/product";

/** The price to pay, the old price (null without a discount) and percent off. */
export function getPrice({
  price,
  priceAfterDiscount = 0,
}: Pick<Product, "price" | "priceAfterDiscount">) {
  const hasDiscount = priceAfterDiscount > 0 && priceAfterDiscount < price;

  if (!hasDiscount) {
    return { current: price, old: null, percentOff: 0 };
  }

  return {
    current: priceAfterDiscount,
    old: price,
    percentOff: Math.round((1 - priceAfterDiscount / price) * 100),
  };
}

export function formatPrice(amount: number) {
  return `${amount.toLocaleString("en-US")} EGP`;
}
