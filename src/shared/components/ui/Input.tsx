import { useId, type ComponentProps, type ReactNode } from "react";

type Props = ComponentProps<"input"> & {
  label: string;
  /** Keeps the label for screen readers only. */
  hideLabel?: boolean;
  icon?: ReactNode;
  error?: string;
};

/** Works with React Hook Form: <Input label="Email" {...register("email")} /> */
export default function Input({
  label,
  hideLabel = false,
  icon,
  error,
  id,
  className = "",
  ...props
}: Props) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div>
      <label
        htmlFor={inputId}
        className={
          hideLabel ? "sr-only" : "text-body mb-2 block text-sm font-semibold"
        }
      >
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
          aria-describedby={error ? errorId : undefined}
          className={`text-navy placeholder:text-muted focus:ring-primary-100 w-full rounded-xl border bg-white py-3 pr-4 transition-colors focus:ring-2 focus:outline-none ${icon ? "pl-12" : "pl-4"} ${error ? "border-red-500" : "border-line focus:border-primary-600"} ${className}`}
          {...props}
        />
      </div>
      {error && (
        <p id={errorId} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
