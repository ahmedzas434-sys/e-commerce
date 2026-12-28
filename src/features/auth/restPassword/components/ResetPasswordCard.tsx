"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Skeleton from "@/shared/components/ui/Skeleton";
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
          <Skeleton className="mx-auto h-6 w-56" />
        )
      }
    >
      {email ? (
        <ResetPasswordForm
          isSaving={reset.isPending}
          errorMessage={reset.error?.message}
          onSubmit={(newPassword) => reset.mutate({ email, newPassword })}
        />
      ) : (
        <div role="status" aria-label="Loading" className="space-y-6">
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-13" />
        </div>
      )}
    </ResetCard>
  );
}
