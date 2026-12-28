import type { Metadata } from "next";
import SignUpScreen from "@/features/auth/signup/screens/SignUpScreen";

export const metadata: Metadata = {
  title: "Sign Up | FreshCart",
};

export default function SignUpPage() {
  return <SignUpScreen />;
}
