import Link from "next/link";
import type { ReactNode } from "react";
import { ROUTES } from "@/shared/utils/routes";
import ResetSteps from "./ResetSteps";

type Props = {
  step: 1 | 2 | 3;
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
};

/** The white card around the three steps of resetting a password. */
export default function ResetCard({ step, title, subtitle, children }: Props) {
  return (
    <div className="min-w-0 rounded-2xl bg-white p-8 shadow-xl lg:p-12">
      <div className="mb-8 text-center">
        <p className="text-primary-600 mb-4 text-3xl font-bold">
          Fresh<span className="text-gray-800">Cart</span>
        </p>
        <h1 className="mb-2 text-2xl font-bold text-gray-800">{title}</h1>
        <div className="wrap-anywhere text-gray-600">{subtitle}</div>
      </div>

      <ResetSteps current={step} />

      {children}

      <p className="mt-8 border-t border-gray-100 pt-6 text-center text-gray-600">
        Remember your password?{" "}
        <Link
          href={ROUTES.login}
          className="text-primary-600 hover:text-primary-700 font-semibold"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}
