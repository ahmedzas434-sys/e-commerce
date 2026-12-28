import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { RESET_EMAIL_KEY } from "@/shared/utils/resetEmail";
import { ROUTES } from "@/shared/utils/routes";
import { unwrapAction } from "@/shared/utils/unwrapAction";
import { resetPasswordAction } from "../services/resetPasswordAction";

/** Saves the new password, forgets the email, then opens Login. */
export function useResetPassword() {
  const router = useRouter();

  return useMutation({
    mutationFn: (values: { email: string; newPassword: string }) =>
      unwrapAction(resetPasswordAction(values)),
    onSuccess: () => {
      sessionStorage.removeItem(RESET_EMAIL_KEY);
      // replace: the Back button must not lead to this form again.
      router.replace(ROUTES.login);
      toast.success("Your password is changed. Please sign in.");
    },
  });
}
