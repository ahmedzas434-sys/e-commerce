import {
  IconKeyFilled,
  IconLockFilled,
  IconMailFilled,
} from "@tabler/icons-react";
import { Fragment } from "react";

const steps = [
  { label: "Email", Icon: IconMailFilled },
  { label: "Code", Icon: IconKeyFilled },
  { label: "New password", Icon: IconLockFilled },
];

type Props = {
  /** 1 is the email, 2 the code, 3 the new password. */
  current: 1 | 2 | 3;
};

function getStepStyle(step: number, current: number) {
  if (step === current) {
    return "bg-primary-600 ring-primary-100 text-white ring-4";
  }
  if (step < current) return "bg-primary-100 text-primary-600";
  return "bg-gray-100 text-gray-400";
}

export default function ResetSteps({ current }: Props) {
  return (
    <ol className="mb-8 flex items-center justify-center gap-2">
      {steps.map(({ label, Icon }, index) => (
        <Fragment key={label}>
          {index > 0 && (
            <li
              aria-hidden
              className={`h-0.5 w-16 ${index < current ? "bg-primary-600" : "bg-line"}`}
            />
          )}
          <li
            aria-current={index + 1 === current ? "step" : undefined}
            className={`flex size-10 shrink-0 items-center justify-center rounded-full ${getStepStyle(index + 1, current)}`}
          >
            <Icon size={16} aria-hidden />
            <span className="sr-only">{label}</span>
          </li>
        </Fragment>
      ))}
    </ol>
  );
}
