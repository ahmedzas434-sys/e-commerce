import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAppDispatch } from "@/shared/store/hooks";
import { authActions } from "@/shared/store/slices/authSlice";
import { queryKeys } from "@/shared/utils/queryKeys";
import { ROUTES } from "@/shared/utils/routes";
import { unwrapAction } from "@/shared/utils/unwrapAction";
import type { ChangePassword } from "../schema/profileSchema";
import { changePasswordAction } from "../services/profileActions";

/** The server already deleted the cookies, so sign out here too. */
export function useChangePassword() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (values: ChangePassword) =>
      unwrapAction(changePasswordAction(values)),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: queryKeys.private });
      dispatch(authActions.clearUser());
      router.replace(ROUTES.loginAndReturn(ROUTES.profileSettings));
      toast.success(
        "Your password is changed. Please sign in with the new one.",
      );
    },
  });
}
