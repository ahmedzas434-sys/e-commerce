import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ROUTES } from "@/shared/utils/routes";
import { unwrapAction } from "@/shared/utils/unwrapAction";
import { signUpAction } from "../services/SignUpActions";
import type { signUpSchemaType } from "../types/signUpTypes";

/** Creates the account, then opens Login. */
export function useSignUp() {
  const router = useRouter();

  return useMutation({
    mutationFn: (values: signUpSchemaType) =>
      unwrapAction(signUpAction(values)),
    onSuccess: () => {
      router.push(ROUTES.login);
      toast.success("Your account is ready. Please sign in.");
    },
  });
}
