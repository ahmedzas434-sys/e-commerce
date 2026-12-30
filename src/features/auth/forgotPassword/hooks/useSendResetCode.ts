import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { unwrapAction } from "@/shared/utils/unwrapAction";
import { sendResetCodeAction } from "../services/forgotPasswordActions";

/** Sends the first code and also the later ones. */
export function useSendResetCode() {
  return useMutation({
    mutationFn: (email: string) => unwrapAction(sendResetCodeAction(email)),
    onSuccess: () =>
      toast.success("Code sent. Check your inbox and Spam folder."),
  });
}
