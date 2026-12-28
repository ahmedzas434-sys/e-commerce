import ResetHero from "../../components/ResetHero";
import ResetPasswordCard from "../components/ResetPasswordCard";

export default function ResetPasswordScreen() {
  return (
    <main className="container grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2">
      <ResetHero />
      <ResetPasswordCard />
    </main>
  );
}
