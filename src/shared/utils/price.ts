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

/** formatPrice(349) gives "349 EGP", formatPrice(349, 2) "349.00 EGP". */
export function formatPrice(amount: number, minimumFractionDigits = 0) {
  return `${amount.toLocaleString("en-US", { minimumFractionDigits })} EGP`;
}
