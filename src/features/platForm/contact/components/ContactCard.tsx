import type { ReactNode } from "react";

type Props = { icon: ReactNode; title: string; children: ReactNode };

/** A white card with an icon, for one way to reach the store. */
export default function ContactCard({ icon, title, children }: Props) {
  return (
    <section className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <span className="bg-primary-50 text-primary-600 flex size-12 shrink-0 items-center justify-center rounded-xl">
        {icon}
      </span>
      <div className="min-w-0">
        <h2 className="text-navy font-semibold">{title}</h2>
        <div className="text-muted mt-1 text-sm">{children}</div>
      </div>
    </section>
  );
}
