import type { ComponentProps, ReactNode } from "react";
import { PressButton } from "@/shared/components/motion/Press";
import ButtonText from "./ButtonText";

const variants = {
  green: "bg-primary-600 text-white hover:bg-primary-700",
  navy: "bg-navy text-white hover:bg-gray-800",
  red: "bg-red-600 text-white hover:bg-red-700",
  orange: "bg-amber-600 text-white hover:bg-amber-700",
  outline: "border border-line bg-white text-body hover:bg-soft",
};

type Variant = keyof typeof variants;

/** The button look alone, for links that should look like buttons. */
export function buttonStyles(variant: Variant = "green") {
  return `inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]}`;
}

type Props = Omit<ComponentProps<typeof PressButton>, "children"> & {
  children?: ReactNode;
  variant?: Variant;
  isLoading?: boolean;
  /** The text while isLoading is true. */
  loadingText?: string;
};

export default function Button({
  variant,
  isLoading = false,
  loadingText = "Saving...",
  type = "button",
  disabled,
  className = "",
  children,
  ...props
}: Props) {
  return (
    <PressButton
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={`${buttonStyles(variant)} ${className}`}
      {...props}
    >
      <ButtonText isPending={isLoading} pendingText={loadingText}>
        {children}
      </ButtonText>
    </PressButton>
  );
}
