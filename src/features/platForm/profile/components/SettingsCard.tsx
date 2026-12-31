import type { ReactNode } from "react";

const iconColors = {
  green: "bg-primary-100 text-primary-600",
  orange: "bg-amber-100 text-amber-600",
};

type Props = {
  icon: ReactNode;
  color: keyof typeof iconColors;
  title: string;
  subtitle: string;
  children: ReactNode;
  /** A second part at the bottom of the same card. */
  footer?: ReactNode;
};

/** A white card around one form of Settings. */
export default function SettingsCard({
  icon,
  color,
  title,
  subtitle,
  children,
  footer,
}: Props) {
  return (
    // overflow-hidden: the footer gets the rounded corners of the card.
    <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
      <div className="p-5 sm:p-8">
        <div className="mb-6 flex items-center gap-4">
          <span
            className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${iconColors[color]}`}
          >
            {icon}
          </span>
          <div>
            <h3 className="text-navy font-bold">{title}</h3>
            <p className="text-muted text-sm">{subtitle}</p>
          </div>
        </div>
        {children}
      </div>
      {footer}
    </section>
  );
}
