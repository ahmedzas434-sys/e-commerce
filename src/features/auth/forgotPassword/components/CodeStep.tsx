import { zodResolver } from "@hookform/resolvers/zod";
import { IconKeyFilled } from "@tabler/icons-react";
import { useForm } from "react-hook-form";
import Button from "@/shared/components/ui/Button";
import Input from "@/shared/components/ui/Input";
import { useVerifyResetCode } from "../hooks/useVerifyResetCode";
import { codeFormSchema } from "../schema/forgotPasswordSchema";
import SpamNote from "./SpamNote";

const textButton =
  "text-primary-600 hover:text-primary-700 disabled:text-muted text-sm font-medium disabled:cursor-not-allowed";

type Props = {
  email: string;
  /** Seconds until another code can be sent. */
  secondsLeft: number;
  isSending: boolean;
  resendError?: string;
  onResend: () => void;
  onChangeEmail: () => void;
};

export default function CodeStep({
  email,
  secondsLeft,
  isSending,
  resendError,
  onResend,
  onChangeEmail,
}: Props) {
  const verify = useVerifyResetCode(email);
  const {
    formState: { errors },
    register,
    handleSubmit,
  } = useForm({
    defaultValues: { code: "" },
    resolver: zodResolver(codeFormSchema),
  });

  const errorMessage = verify.error?.message ?? resendError;

  function handleResend() {
    // The old "wrong code" message says nothing about the new code.
    verify.reset();
    onResend();
  }

  return (
    <>
      <form
        className="space-y-6"
        noValidate
        onSubmit={handleSubmit(({ code }) => verify.mutate(code))}
      >
        <div className="space-y-3">
          <Input
            id="code"
            label="Reset Code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="Enter the code"
            icon={<IconKeyFilled size={20} />}
            className="border-2"
            autoFocus
            error={errors.code?.message}
            // "code-error" is the id Input gives to its error.
            aria-describedby={
              errors.code ? "code-error spam-note" : "spam-note"
            }
            {...register("code")}
          />
          <SpamNote id="spam-note" />
        </div>

        {errorMessage && (
          <p role="alert" className="text-sm text-red-600">
            {errorMessage}
          </p>
        )}

        <Button
          type="submit"
          isLoading={verify.isPending}
          loadingText="Checking..."
          className="w-full text-lg shadow-lg"
        >
          Verify Code
        </Button>
      </form>

      <div className="mt-6 flex flex-wrap justify-between gap-x-6 gap-y-3">
        <button
          type="button"
          disabled={secondsLeft > 0 || isSending}
          onClick={handleResend}
          className={textButton}
        >
          {isSending
            ? "Sending..."
            : secondsLeft > 0
              ? `Resend code in ${secondsLeft}s`
              : "Resend code"}
        </button>
        <button
          type="button"
          disabled={isSending}
          onClick={onChangeEmail}
          className={textButton}
        >
          Use another email
        </button>
      </div>
    </>
  );
}
