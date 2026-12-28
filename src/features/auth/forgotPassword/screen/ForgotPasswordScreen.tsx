import ResetHero from "../../components/ResetHero";
import ForgotPasswordCard from "../components/ForgotPasswordCard";

export default function ForgotPasswordScreen() {
  return (
    <main className="container grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2">
      <ResetHero />
      <ForgotPasswordCard />
    </main>
  );
}
