import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAppDispatch } from "@/shared/store/hooks";
import { authActions } from "@/shared/store/slices/authSlice";
import { queryKeys } from "@/shared/utils/queryKeys";
import { unwrapAction } from "@/shared/utils/unwrapAction";
import { loginAction } from "../service/loginAction";
import type { loginSchemaType } from "../type/loginType";

/** Signs in, puts the user in Redux for the header, then opens `returnTo`. */
export function useLogin(returnTo: string) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (values: loginSchemaType) => unwrapAction(loginAction(values)),
    onSuccess: (user) => {
      // Someone else may have been signed in: never show their cart.
      queryClient.removeQueries({ queryKey: queryKeys.private });
      dispatch(authActions.setUser(user));
      // replace: the Back button must not lead to the login form again.
      router.replace(returnTo);
      toast.success(`Welcome back, ${user.name}!`);
    },
  });
}
