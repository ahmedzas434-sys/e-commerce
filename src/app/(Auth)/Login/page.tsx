import type { Metadata } from "next";
import LoginScreen from "@/features/auth/login/screen/LoginScreen";
import { getSafePath } from "@/shared/utils/getSafePath";

export const metadata: Metadata = {
  title: "Login | FreshCart",
};

export default async function LoginPage({ searchParams }: PageProps<"/Login">) {
  const { callbackUrl } = await searchParams;

  return <LoginScreen returnTo={getSafePath(callbackUrl)} />;
}
