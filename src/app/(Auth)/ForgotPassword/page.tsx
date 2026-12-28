import type { Metadata } from "next";
import ForgotPasswordScreen from "@/features/auth/forgotPassword/screen/ForgotPasswordScreen";

export const metadata: Metadata = {
  title: "Forgot Password | FreshCart",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordScreen />;
}
