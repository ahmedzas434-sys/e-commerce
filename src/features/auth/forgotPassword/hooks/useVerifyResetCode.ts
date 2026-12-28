import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { RESET_EMAIL_KEY } from "@/shared/utils/resetEmail";
import { ROUTES } from "@/shared/utils/routes";
import { unwrapAction } from "@/shared/utils/unwrapAction";
import { verifyResetCodeAction } from "../services/forgotPasswordActions";

/** Checks the code, then opens step 3, which needs to know the email. */
export function useVerifyResetCode(email: string) {
  const router = useRouter();

  return useMutation({
    mutationFn: (code: string) => unwrapAction(verifyResetCodeAction(code)),
    onSuccess: () => {
      sessionStorage.setItem(RESET_EMAIL_KEY, email);
      router.push(ROUTES.resetPassword);
    },
  });
}
