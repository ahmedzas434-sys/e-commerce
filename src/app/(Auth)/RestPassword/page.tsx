import ResetPasswordScreen from "@/features/auth/restPassword/screen/ResetPasswordScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Reset Password",
  description: "Choose a new password for your FreshCart account.",
  path: ROUTES.resetPassword,
  isHidden: true,
});

export default function RestPasswordPage() {
  return <ResetPasswordScreen />;
}
