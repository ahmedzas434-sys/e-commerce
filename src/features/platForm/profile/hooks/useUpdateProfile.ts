import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAppDispatch } from "@/shared/store/hooks";
import { authActions } from "@/shared/store/slices/authSlice";
import { queryKeys } from "@/shared/utils/queryKeys";
import { unwrapAction } from "@/shared/utils/unwrapAction";
import type { Account, ProfileChanges } from "../schema/profileSchema";
import { updateProfileAction } from "../services/profileActions";

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (changes: ProfileChanges) =>
      unwrapAction(updateProfileAction(changes)),
    onSuccess: (user, changes) => {
      // The header reads the name and email from Redux.
      dispatch(authActions.setUser(user));
      queryClient.setQueryData<Account>(
        queryKeys.account,
        // The answer has no phone, so it comes from what we sent.
        (old) => old && { ...old, ...changes, ...user },
      );
      toast.success("Your details are saved.");
    },
  });
}
