import type { Metadata } from "next";
import ResetPasswordScreen from "@/features/auth/restPassword/screen/ResetPasswordScreen";

export const metadata: Metadata = {
  title: "Reset Password | FreshCart",
};

export default function RestPasswordPage() {
  return <ResetPasswordScreen />;
}
