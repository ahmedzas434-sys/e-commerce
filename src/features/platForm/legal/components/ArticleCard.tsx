import type { ReactNode } from "react";

export type Article = {
  icon: ReactNode;
  title: string;
  points: ReactNode[];
};

type Props = { article: Article; number: number };

/** One article. The numbers (1.1, 1.2) come from its place in the array. */
export default function ArticleCard({ article, number }: Props) {
  const { icon, title, points } = article;

  return (
    <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">
      <div className="flex items-center gap-4">
        <span
          aria-hidden
          className="from-primary-100 to-primary-50 text-primary-600 flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br"
        >
          {icon}
        </span>
        <div className="min-w-0">
          <p className="text-primary-600 mb-1 text-xs font-semibold tracking-wide uppercase">
            Article {number}
          </p>
          <h2 className="text-navy text-xl font-bold">{title}</h2>
        </div>
      </div>

      <ol className="mt-6 space-y-3.5">
        {points.map((point, index) => (
          <li key={index} className="flex items-start gap-3 text-sm">
            <span className="bg-primary-50 text-primary-600 mt-0.5 shrink-0 rounded-md px-2 py-0.5 text-xs font-bold">
              {number}.{index + 1}
            </span>
            <p className="min-w-0 wrap-break-word">{point}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
