import { useMutation } from "@tanstack/react-query";
import { unwrapAction } from "@/shared/utils/unwrapAction";
import { sendResetCodeAction } from "../services/forgotPasswordActions";

export function useSendResetCode() {
  return useMutation({
    mutationFn: (email: string) => unwrapAction(sendResetCodeAction(email)),
  });
}
