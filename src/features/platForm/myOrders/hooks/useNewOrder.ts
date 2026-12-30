import { useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/shared/hooks/useCart";
import { queryKeys } from "@/shared/utils/queryKeys";
import { ROUTES } from "@/shared/utils/routes";

const WAIT_MS = 2000;
const MAX_TRIES = 15;

/**
 * What to say about an order that was just made. A cash order (?placed=1)
 * already exists. A card order (?paid=1) is created a moment after the payment,
 * and then the API empties the cart. So while the cart has products, we wait.
 */
export function useNewOrder() {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const cart = useCart();
  const [tries, setTries] = useState(0);
  // Remembered here, because the effect below removes it from the URL.
  const [reason] = useState(() => {
    if (searchParams.has("placed")) return "cash";
    return searchParams.has("paid") ? "card" : null;
  });

  const isCartEmpty = cart.data?.data.products.length === 0;
  const isPlaced = reason === "cash" || (reason === "card" && isCartEmpty);
  const isMissing = reason === "card" && !isCartEmpty;
  const isWaiting = isMissing && tries < MAX_TRIES;

  // Once the message is on the screen, a refresh must not show it again.
  useEffect(() => {
    if (isPlaced) window.history.replaceState(null, "", ROUTES.orders);
  }, [isPlaced]);

  useEffect(() => {
    if (!isWaiting) return;
    const timer = setTimeout(async () => {
      // First the cart: when it is empty, the orders contain the new one.
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart });
      await queryClient.invalidateQueries({ queryKey: queryKeys.orders });
      setTries(tries + 1);
    }, WAIT_MS);
    return () => clearTimeout(timer);
  }, [isWaiting, tries, queryClient]);

  return {
    isPlaced,
    isWaiting,
    /** We waited long enough. The user can ask again. */
    isLate: isMissing && !isWaiting,
    checkAgain: () => setTries(0),
  };
}
