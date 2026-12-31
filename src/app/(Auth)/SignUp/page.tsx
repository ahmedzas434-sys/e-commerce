import SignUpScreen from "@/features/auth/signup/screens/SignUpScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Sign Up",
  description:
    "Create a free FreshCart account to save products, fill your cart and follow your orders.",
  path: ROUTES.signUp,
});

export default function SignUpPage() {
  return <SignUpScreen />;
}
