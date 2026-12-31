import { useId, type ComponentProps, type ReactNode } from "react";
import Skeleton from "./Skeleton";

const labelText = "text-body mb-2 block text-sm font-semibold";

/** The real label with a gray field, while the value is loading. */
export function InputSkeleton({ label }: { label: string }) {
  return (
    <div>
      <p className={labelText}>{label}</p>
      <Skeleton className="h-12.5 rounded-xl" />
    </div>
  );
}

type Props = ComponentProps<"input"> & {
  label: string;
  /** Keeps the label for screen readers only. */
  hideLabel?: boolean;
  icon?: ReactNode;
  /** A button at the end of the field, for example "Show password". */
  endButton?: ReactNode;
  /** A small line under the field. */
  hint?: string;
  error?: string;
};

/** Works with React Hook Form: <Input label="Email" {...register("email")} /> */
export default function Input({
  label,
  hideLabel = false,
  icon,
  endButton,
  hint,
  error,
  id,
  className = "",
  ...props
}: Props) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const describedBy = [error && errorId, hint && hintId].filter(Boolean);

  return (
    <div>
      <label htmlFor={inputId} className={hideLabel ? "sr-only" : labelText}>
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span className="text-muted pointer-events-none absolute top-1/2 left-4 -translate-y-1/2">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy.join(" ") || undefined}
          className={`text-navy placeholder:text-muted focus:ring-primary-100 w-full rounded-xl border bg-white py-3 transition-colors focus:ring-2 focus:outline-none ${icon ? "pl-12" : "pl-4"} ${endButton ? "pr-12" : "pr-4"} ${error ? "border-red-500" : "border-line focus:border-primary-600"} ${className}`}
          {...props}
        />
        {endButton && (
          <span className="absolute top-1/2 right-4 flex -translate-y-1/2">
            {endButton}
          </span>
        )}
      </div>
      {hint && (
        <p id={hintId} className="text-muted mt-1 text-xs">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
