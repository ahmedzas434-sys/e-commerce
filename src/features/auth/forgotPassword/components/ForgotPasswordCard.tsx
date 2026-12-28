"use client";

import { useState } from "react";
import { toast } from "sonner";
import ResetCard from "../../components/ResetCard";
import { useCountdown } from "../hooks/useCountdown";
import { useSendResetCode } from "../hooks/useSendResetCode";
import CodeStep from "./CodeStep";
import EmailStep from "./EmailStep";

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
    <ResetCard
      step={step}
      title={step === 1 ? "Forgot Password?" : "Check your email"}
      subtitle={
        step === 1 ? (
          "No worries, we'll send you a reset code"
        ) : (
          <>
            We sent a reset code to <strong>{email}</strong>
          </>
        )
      }
    >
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
    </ResetCard>
  );
}
