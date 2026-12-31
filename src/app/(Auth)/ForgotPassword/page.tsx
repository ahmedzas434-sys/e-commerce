import ForgotPasswordScreen from "@/features/auth/forgotPassword/screen/ForgotPasswordScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Forgot Password",
  description: "Get a code by email to choose a new FreshCart password.",
  path: ROUTES.forgotPassword,
  isHidden: true,
});

export default function ForgotPasswordPage() {
  return <ForgotPasswordScreen />;
}
