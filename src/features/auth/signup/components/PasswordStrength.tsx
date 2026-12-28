import { PASSWORD_RULES } from "../schema/signUpSchema";

// One entry for each number of rules the password follows, from 0 to 5.
const levels = [
  { label: "Weak", bar: "w-0" },
  { label: "Weak", bar: "w-1/5 bg-red-500" },
  { label: "Weak", bar: "w-2/5 bg-red-500" },
  { label: "Fair", bar: "w-3/5 bg-orange-500" },
  { label: "Good", bar: "w-4/5 bg-star" },
  { label: "Strong", bar: "w-full bg-primary-600" },
];

type Props = { password: string };

export default function PasswordStrength({ password }: Props) {
  const passed = Object.values(PASSWORD_RULES).filter((rule) =>
    rule.test(password),
  ).length;
  const { label, bar } = levels[passed];

  return (
    <div>
      <div className="flex items-center gap-2">
        <div className="h-1 grow overflow-hidden rounded-md bg-gray-200">
          <div className={`h-full transition-all ${bar}`} />
        </div>
        <span className="w-12 text-sm">{label}</span>
      </div>
      <p className="text-muted text-xs">
        Must be at least 8 characters with numbers and symbols
      </p>
    </div>
  );
}
