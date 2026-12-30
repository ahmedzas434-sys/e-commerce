"use server";

import type { AxiosRequestConfig } from "axios";
import {
  cartChangeSchema,
  productIdSchema,
  type CartChange,
} from "@/shared/schemas/cartSchema";
import type { ActionResult } from "@/shared/types/api";
import type { CartResponse } from "@/shared/types/cart";
import type { Product } from "@/shared/types/product";
import { serverApi } from "./serverApi";

type CartResult = ActionResult<CartResponse>;

const EMPTY_CART: CartResponse = {
  status: "success",
  numOfCartItems: 0,
  data: { products: [], totalCartPrice: 0 },
};

const INVALID = {
  ok: false,
  message: "This cart change is not valid.",
} as const;

export async function getCartAction(): Promise<CartResult> {
  const cart = await serverApi<CartResponse>({ url: "/cart" });
  // The API answers 404 when the user has no cart. For us that is an empty one.
  if (!cart.ok && cart.status === 404) return { ok: true, data: EMPTY_CART };
  return cart;
}

/**
 * Sends one change, then reads the cart again. The answers of POST and PUT do
 * not tell the stock of the products, and we need it to limit the quantity.
 */
async function changeCart(request: AxiosRequestConfig): Promise<CartResult> {
  const changed = await serverApi<unknown>(request);
  return changed.ok ? getCartAction() : changed;
}

/** Sets the count of a product that is already in the cart. */
function saveCount(productId: string, count: number) {
  return changeCart({
    method: "PUT",
    url: `/cart/${productId}`,
    data: { count },
  });
}

/** Adds units to the ones that are already in the cart. */
export async function addToCartAction(change: CartChange): Promise<CartResult> {
  const parsed = cartChangeSchema.safeParse(change);
  if (!parsed.success) return INVALID;
  const { productId, quantity } = parsed.data;

  const [cart, product] = await Promise.all([
    getCartAction(),
    serverApi<{ data: Product }>({ url: `/products/${productId}` }),
  ]);
  if (!cart.ok) return cart;
  if (!product.ok) return product;

  const item = cart.data.data.products.find(
    ({ product }) => product._id === productId,
  );
  const inCart = item?.count ?? 0;
  const stock = product.data.data.quantity;

  // The API accepts more than the stock, so we have to check it ourselves.
  if (inCart + quantity > stock) {
    const message = inCart
      ? `Only ${stock} in stock, and you already have ${inCart} in your cart.`
      : `Only ${stock} in stock.`;
    return { ok: false, message };
  }

  // POST always adds one unit. PUT then sets the count we want.
  if (!item) {
    const added = await serverApi<unknown>({
      method: "POST",
      url: "/cart",
      data: { productId },
    });
    if (!added.ok) return added;
  }
  return saveCount(productId, inCart + quantity);
}

/** Changes the quantity of a product in the cart to exactly this number. */
export async function updateCartItemAction(
  change: CartChange,
): Promise<CartResult> {
  const parsed = cartChangeSchema.safeParse(change);
  if (!parsed.success) return INVALID;
  const { productId, quantity } = parsed.data;

  const cart = await getCartAction();
  if (!cart.ok) return cart;

  const item = cart.data.data.products.find(
    ({ product }) => product._id === productId,
  );
  if (!item) {
    return { ok: false, message: "This product is no longer in your cart." };
  }
  if (quantity > item.product.quantity) {
    return { ok: false, message: `Only ${item.product.quantity} in stock.` };
  }
  return saveCount(productId, quantity);
}

export async function removeCartItemAction(
  productId: string,
): Promise<CartResult> {
  const parsed = productIdSchema.safeParse(productId);
  if (!parsed.success) return INVALID;

  return changeCart({ method: "DELETE", url: `/cart/${parsed.data}` });
}

export async function clearCartAction(): Promise<CartResult> {
  return changeCart({ method: "DELETE", url: "/cart" });
}
