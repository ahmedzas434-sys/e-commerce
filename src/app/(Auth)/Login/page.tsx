import LoginScreen from "@/features/auth/login/screen/LoginScreen";
import { getSafePath } from "@/shared/utils/getSafePath";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Login",
  description:
    "Sign in to your FreshCart account to see your cart, your wishlist and your orders.",
  path: ROUTES.login,
});

export default async function LoginPage({ searchParams }: PageProps<"/Login">) {
  const { callbackUrl } = await searchParams;

  return <LoginScreen returnTo={getSafePath(callbackUrl)} />;
}
