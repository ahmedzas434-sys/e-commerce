import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { changeWishlistAction } from "@/shared/services/wishlistActions";
import { useAppSelector } from "@/shared/store/hooks";
import type { Product } from "@/shared/types/product";
import type { WishlistResponse } from "@/shared/types/wishlist";
import { queryKeys } from "@/shared/utils/queryKeys";
import { ROUTES } from "@/shared/utils/routes";
import { SessionExpiredError, unwrapAction } from "@/shared/utils/unwrapAction";
import { useIsHydrated } from "./useIsHydrated";
import { useWishlist } from "./useWishlist";

/** The heart of one product. Visitors go to Login and then come back. */
export function useToggleWishlist(product: Product) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);
  const wishlist = useWishlist();
  // The wishlist can arrive before a slow page has started in the browser. The
  // server never knows it, so the first render always shows an empty heart.
  const isHydrated = useIsHydrated();
  const isInWishlist =
    wishlist.data?.data.some(({ _id }) => _id === product._id) ?? false;
  const isSaved = isHydrated && isInWishlist;

  /** Changes what useWishlist reads, so every heart and the badge follow. */
  function showAs(saved: boolean) {
    queryClient.setQueryData<WishlistResponse>(queryKeys.wishlist, (old) => {
      if (!old) return old; // Not loaded yet.
      const others = old.data.filter(({ _id }) => _id !== product._id);
      const data = saved ? [...others, product] : others;
      return { ...old, data, count: data.length };
    });
  }

  const { mutate } = useMutation({
    mutationKey: queryKeys.wishlist,
    // Fast clicks wait for each other, so the last click wins.
    scope: { id: "wishlist" },
    mutationFn: (save: boolean) =>
      unwrapAction(changeWishlistAction({ productId: product._id, save })),
    // Optimistic: runs before the request, so the heart changes immediately.
    onMutate: async (save) => {
      // An answer that is still on its way would undo our change.
      await queryClient.cancelQueries({ queryKey: queryKeys.wishlist });
      showAs(save);
    },
    onError: (error, save) => {
      showAs(!save);
      // Providers.tsx already shows the message and opens Login.
      if (error instanceof SessionExpiredError) return;
      toast.error(error.message);
    },
    onSettled: () => {
      // After the last change, read the real list from the API again.
      if (queryClient.isMutating({ mutationKey: queryKeys.wishlist }) === 1) {
        queryClient.invalidateQueries({ queryKey: queryKeys.wishlist });
      }
    },
  });

  function toggle() {
    if (!isSignedIn) {
      const { pathname, search } = window.location;
      router.push(ROUTES.loginAndReturn(pathname + search));
      return;
    }
    mutate(!isSaved);
  }

  // False until we know the answer: an empty heart can still become full.
  const isLoaded = isHydrated && wishlist.data !== undefined;

  return { isSaved, isLoaded, toggle };
}
