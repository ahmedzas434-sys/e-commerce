"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { SkeletonText } from "@/shared/components/ui/Skeleton";
import { ROUTES } from "@/shared/utils/routes";
import ResetCard from "../../components/ResetCard";
import { useResetEmail } from "../hooks/useResetEmail";
import { useResetPassword } from "../hooks/useResetPassword";
import ResetPasswordForm from "./ResetPasswordForm";

export default function ResetPasswordCard() {
  const router = useRouter();
  const email = useResetEmail();
  const reset = useResetPassword();

  // After a success the email is gone too, but then the user goes to Login.
  const mustStartAgain = email === null && reset.isIdle;

  useEffect(() => {
    if (mustStartAgain) router.replace(ROUTES.forgotPassword);
  }, [mustStartAgain, router]);

  return (
    <ResetCard
      step={3}
      title="Create New Password"
      subtitle={
        email ? (
          <>
            For your account <strong>{email}</strong>
          </>
        ) : (
          <>
            <span role="status" className="sr-only">
              Loading your email
            </span>
            <SkeletonText className="mx-auto w-56" />
            {/* On a phone the email is on a second line. */}
            <SkeletonText className="mx-auto w-40 sm:hidden" />
          </>
        )
      }
    >
      {/* The form is always the real one, but it only works with an email. */}
      <div inert={!email}>
        <ResetPasswordForm
          isSaving={reset.isPending}
          errorMessage={reset.error?.message}
          onSubmit={(newPassword) => {
            if (email) reset.mutate({ email, newPassword });
          }}
        />
      </div>
    </ResetCard>
  );
}
