"use server";

import { getAddressesAction } from "@/shared/services/addressActions";
import { getCartAction } from "@/shared/services/cartActions";
import { serverApi } from "@/shared/services/serverApi";
import type { ActionResult } from "@/shared/types/api";
import type { ShippingAddress } from "@/shared/types/order";
import { checkoutSchema, type CheckoutValues } from "../schema/checkoutSchema";

type PlacedOrder = {
  /** The payment page to open, or null for a cash order. */
  paymentUrl: string | null;
  /** False only when the customer asked to save it and that failed. */
  isAddressSaved: boolean;
};

function refuse(message: string) {
  return { ok: false, message } as const;
}

/** Creates the order. The API empties the cart. */
async function orderWithCash(
  cartId: string,
  shippingAddress: ShippingAddress,
): Promise<ActionResult<string | null>> {
  const order = await serverApi<unknown>({
    method: "POST",
    url: `/orders/${cartId}`,
    data: { shippingAddress },
  });
  return order.ok ? { ok: true, data: null } : order;
}

/** Only opens a payment. The API creates the order after the customer pays. */
async function startCardPayment(
  cartId: string,
  shippingAddress: ShippingAddress,
): Promise<ActionResult<string>> {
  const siteUrl = process.env.SITE_URL;
  if (!siteUrl) {
    console.error("SITE_URL is missing. See .env.example.");
    return refuse("Card payment is not available now. Please pay with cash.");
  }

  const payment = await serverApi<{ session: { url: string } }>({
    method: "POST",
    url: `/orders/checkout-session/${cartId}`,
    params: { url: siteUrl },
    data: { shippingAddress },
  });
  return payment.ok ? { ok: true, data: payment.data.session.url } : payment;
}

/** Saves the address, unless the same one is already there. */
async function saveNewAddress(address: ShippingAddress) {
  const saved = await getAddressesAction();
  if (!saved.ok) return false;

  const isKnown = saved.data.data.some(
    ({ details, city, phone }) =>
      details === address.details &&
      city === address.city &&
      phone === address.phone,
  );
  if (isKnown) return true;

  const added = await serverApi<unknown>({
    method: "POST",
    url: "/addresses",
    // The API wants a name too. Our form has none, so we use the city.
    data: { ...address, name: address.city },
  });
  return added.ok;
}

export async function placeOrderAction(
  values: CheckoutValues,
): Promise<ActionResult<PlacedOrder>> {
  const parsed = checkoutSchema.safeParse(values);
  if (!parsed.success) return refuse(parsed.error.issues[0].message);
  const { address, saveAddress, payment, total } = parsed.data;

  // The cart of the signed-in user. We never take its id from the browser.
  const cart = await getCartAction();
  if (!cart.ok) return cart;
  const { cartId, data } = cart.data;

  if (!cartId || data.products.length === 0) {
    return refuse("Your cart is empty.");
  }
  if (data.totalCartPrice !== total) {
    return refuse("Your cart has changed. Check the new total and try again.");
  }
  const missing = data.products.find(
    ({ count, product }) => count > product.quantity,
  );
  if (missing) {
    const { title, quantity } = missing.product;
    return refuse(`Only ${quantity} of "${title}" in stock. Change your cart.`);
  }

  const order =
    payment === "cash"
      ? await orderWithCash(cartId, address)
      : await startCardPayment(cartId, address);
  if (!order.ok) return order;

  // Last, so that a failed order does not save the address again and again.
  const isAddressSaved = saveAddress ? await saveNewAddress(address) : true;
  return { ok: true, data: { paymentUrl: order.data, isAddressSaved } };
}
