"use server";

import {
  wishlistChangeSchema,
  type WishlistChange,
} from "@/shared/schemas/wishlistSchema";
import type { ActionResult } from "@/shared/types/api";
import type {
  WishlistChangeResponse,
  WishlistResponse,
} from "@/shared/types/wishlist";
import { serverApi } from "./serverApi";

export async function getWishlistAction() {
  return serverApi<WishlistResponse>({ url: "/wishlist" });
}

/** Saves or removes one product. Doing the same twice is not a problem. */
export async function changeWishlistAction(
  change: WishlistChange,
): Promise<ActionResult<WishlistChangeResponse>> {
  const parsed = wishlistChangeSchema.safeParse(change);
  if (!parsed.success) {
    return { ok: false, message: "This wishlist change is not valid." };
  }
  const { productId, save } = parsed.data;

  return serverApi<WishlistChangeResponse>(
    save
      ? { method: "POST", url: "/wishlist", data: { productId } }
      : { method: "DELETE", url: `/wishlist/${productId}` },
  );
}
