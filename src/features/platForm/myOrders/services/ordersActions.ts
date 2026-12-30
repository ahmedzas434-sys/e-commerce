"use server";

import { serverApi } from "@/shared/services/serverApi";
import type { ActionResult } from "@/shared/types/api";
import type { Order } from "@/shared/types/order";

/** The orders of the signed-in user, newest first. */
export async function getOrdersAction(): Promise<ActionResult<Order[]>> {
  // The orders request answers for any user id, and does not check the token.
  // So the id must come from the API, which refuses a false token.
  const session = await serverApi<{ decoded: { id: string } }>({
    url: "/auth/verifyToken",
  });
  if (!session.ok) return session;

  const orders = await serverApi<Order[]>({
    url: `/orders/user/${session.data.decoded.id}`,
  });
  if (!orders.ok) return orders;

  // These dates are ISO texts, so the order of the letters is the order in time.
  const newestFirst = orders.data.toSorted((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  return { ok: true, data: newestFirst };
}
