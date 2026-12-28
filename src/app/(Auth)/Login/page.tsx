import LoginScreen from "@/features/auth/login/screen/LoginScreen";
import { getSafePath } from "@/shared/utils/getSafePath";

export default async function LoginPage({ searchParams }: PageProps<"/Login">) {
  const { callbackUrl } = await searchParams;

  return <LoginScreen returnTo={getSafePath(callbackUrl)} />;
}
