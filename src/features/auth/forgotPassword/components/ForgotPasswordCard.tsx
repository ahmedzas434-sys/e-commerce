"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ROUTES } from "@/shared/utils/routes";
import { useCountdown } from "../hooks/useCountdown";
import { useSendResetCode } from "../hooks/useSendResetCode";
import CodeStep from "./CodeStep";
import EmailStep from "./EmailStep";
import ResetSteps from "./ResetSteps";

const RESEND_SECONDS = 60;

/** Holds what both steps share: the email, the step and the countdown. */
export default function ForgotPasswordCard() {
  const [step, setStep] = useState<1 | 2>(1);
  // The address that got the last code.
  const [email, setEmail] = useState("");
  const sendCode = useSendResetCode();
  const countdown = useCountdown(RESEND_SECONDS);

  function handleEmail(newEmail: string) {
    // Going back and forth must not send a second code too early.
    if (newEmail === email && countdown.secondsLeft > 0) {
      setStep(2);
      return;
    }
    sendCode.mutate(newEmail, {
      onSuccess: () => {
        setEmail(newEmail);
        setStep(2);
        countdown.start();
      },
    });
  }

  function handleResend() {
    sendCode.mutate(email, {
      onSuccess: () => {
        countdown.start();
        toast.success("We sent you a new code.");
      },
    });
  }

  function handleChangeEmail() {
    sendCode.reset();
    setStep(1);
  }

  return (
    <div className="min-w-0 rounded-2xl bg-white p-8 shadow-xl lg:p-12">
      <div className="mb-8 text-center">
        <p className="text-primary-600 mb-4 text-3xl font-bold">
          Fresh<span className="text-gray-800">Cart</span>
        </p>
        <h1 className="mb-2 text-2xl font-bold text-gray-800">
          {step === 1 ? "Forgot Password?" : "Check your email"}
        </h1>
        <p className="wrap-anywhere text-gray-600">
          {step === 1 ? (
            "No worries, we'll send you a reset code"
          ) : (
            <>
              We sent a reset code to <strong>{email}</strong>
            </>
          )}
        </p>
      </div>

      <ResetSteps current={step} />

      {step === 1 ? (
        <EmailStep
          initialEmail={email}
          isSending={sendCode.isPending}
          errorMessage={sendCode.error?.message}
          onSubmit={handleEmail}
        />
      ) : (
        <CodeStep
          email={email}
          secondsLeft={countdown.secondsLeft}
          isSending={sendCode.isPending}
          resendError={sendCode.error?.message}
          onResend={handleResend}
          onChangeEmail={handleChangeEmail}
        />
      )}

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
