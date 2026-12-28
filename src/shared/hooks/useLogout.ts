import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { logoutAction } from "@/shared/services/authActions";
import { useAppDispatch } from "@/shared/store/hooks";
import { authActions } from "@/shared/store/slices/authSlice";
import { queryKeys } from "@/shared/utils/queryKeys";
import { ROUTES } from "@/shared/utils/routes";
import { unwrapAction } from "@/shared/utils/unwrapAction";

/** Deletes the cookie, then forgets the user and their cart, wishlist, etc. */
export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: () => unwrapAction(logoutAction()),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: queryKeys.private });
      dispatch(authActions.clearUser());
      router.push(ROUTES.home);
      toast.success("You are signed out.");
    },
    onError: () => toast.error("We couldn't sign you out. Please try again."),
  });
}
