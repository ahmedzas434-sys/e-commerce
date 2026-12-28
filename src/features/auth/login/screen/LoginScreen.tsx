import LoginForm from "../components/LoginForm";
import LoginHero from "../components/LoginHero";

type Props = { returnTo: string };

export default function LoginScreen({ returnTo }: Props) {
  return (
    <>
      <div className="container grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2">
        <LoginHero />
        <LoginForm returnTo={returnTo} />
      </div>
    </>
  );
}
