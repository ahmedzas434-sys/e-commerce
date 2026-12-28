import {
  IconLockFilled,
  IconMailFilled,
  IconShieldHalfFilled,
} from "@tabler/icons-react";

const benefits = [
  { label: "Email Verification", Icon: IconMailFilled },
  { label: "Secure Reset", Icon: IconShieldHalfFilled },
  { label: "Encrypted", Icon: IconLockFilled },
];

const smallTile =
  "text-primary-500 flex size-14 items-center justify-center rounded-2xl bg-white shadow-lg";
const circle = "bg-primary-100/70 absolute rounded-full";

/** The left side. Hidden on phones and tablets, like on the Login page. */
export default function ResetHero() {
  return (
    <div className="hidden space-y-6 text-center lg:block">
      {/* Only decoration, so screen readers skip it. */}
      <div
        aria-hidden
        className="from-primary-50 to-primary-100/50 relative flex h-96 flex-col items-center justify-center gap-6 overflow-hidden rounded-2xl bg-linear-to-br shadow-lg"
      >
        <div className={`${circle} top-8 left-8 size-24`} />
        <div className={`${circle} top-20 right-20 size-16`} />
        <div className={`${circle} right-10 bottom-12 size-32`} />

        <div className="relative flex items-center gap-2">
          <div className={`${smallTile} -translate-y-3 -rotate-12`}>
            <IconMailFilled size={24} />
          </div>
          <div className="flex size-28 rotate-3 items-center justify-center rounded-3xl bg-white shadow-xl">
            <div className="bg-primary-100 text-primary-600 flex size-20 items-center justify-center rounded-2xl">
              <IconLockFilled size={44} />
            </div>
          </div>
          <div className={`${smallTile} translate-y-1 rotate-12`}>
            <IconShieldHalfFilled size={24} />
          </div>
        </div>
        <div className="relative flex gap-3 *:size-3 *:rounded-full">
          <div className="bg-primary-400" />
          <div className="bg-primary-500" />
          <div className="bg-primary-600" />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-gray-800">
          Reset Your Password
        </h2>
        <p className="text-lg text-gray-600">
          Don&apos;t worry, it happens to the best of us. We&apos;ll help you
          get back into your account in no time.
        </p>
        <ul className="flex items-center justify-center gap-8 text-sm text-gray-500">
          {benefits.map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon size={18} className="text-primary-600" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
