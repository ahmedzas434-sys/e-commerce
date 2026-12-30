import type { ReactNode } from "react";

type Props = { icon: ReactNode; title: string; children: ReactNode };

/** A white card with a title, for one question of the form. */
export default function FormCard({ icon, title, children }: Props) {
  return (
    // min-w-0: without it, a fieldset grows with long text.
    <fieldset className="min-w-0 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
      {/* float: a legend sits on the border of its fieldset without it. */}
      <legend className="text-navy float-left mb-5 flex w-full items-center gap-3 text-lg font-bold">
        <span className="bg-primary-100 text-primary-600 flex size-10 items-center justify-center rounded-xl">
          {icon}
        </span>
        {title}
      </legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}
