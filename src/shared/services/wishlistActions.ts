"use server";

import type { WishlistResponse } from "@/shared/types/wishlist";
import { serverApi } from "./serverApi";

export async function getWishlistAction() {
  return serverApi<WishlistResponse>({ url: "/wishlist" });
}
