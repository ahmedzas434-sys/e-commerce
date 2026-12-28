"use server";

import type { CartResponse } from "@/shared/types/cart";
import { serverApi } from "./serverApi";

export async function getCartAction() {
  return serverApi<CartResponse>({ url: "/cart" });
}
