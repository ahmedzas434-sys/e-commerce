import type { Icon } from "@tabler/icons-react";
import { PressLink } from "@/shared/components/motion/Press";
import { buttonStyles } from "@/shared/components/ui/Button";
import PageBanner from "@/shared/components/ui/PageBanner";
import { ROUTES } from "@/shared/utils/routes";
import ArticleCard, { type Article } from "./ArticleCard";

/** Change it when the text of Terms or Privacy Policy changes. */
const LAST_UPDATED = "December 2026";

const noticeColors = {
  amber: {
    box: "border-amber-200 from-amber-50 to-orange-50 text-amber-800",
    title: "text-amber-900",
    icon: "bg-amber-500 shadow-amber-500/30",
  },
  green: {
    box: "border-primary-200 from-primary-50 to-emerald-50 text-primary-800",
    title: "text-primary-900",
    icon: "bg-primary-500 shadow-primary-500/30",
  },
};

type Props = {
  title: string;
  /** Used in the banner and in the notice. */
  PageIcon: Icon;
  notice: { color: keyof typeof noticeColors; title: string; text: string };
  articles: Article[];
  /** The other legal page. */
  otherPage: { label: string; href: string };
};

/** The layout of Terms and Privacy Policy. Each page only sends its content. */
export default function LegalPage({
  title,
  PageIcon,
  notice,
  articles,
  otherPage,
}: Props) {
  const colors = noticeColors[notice.color];

  return (
    <main className="bg-page">
      <PageBanner
        size="large"
        title={title}
        subtitle={`Last updated: ${LAST_UPDATED}`}
        icon={<PageIcon className="size-9 sm:size-10" />}
      />

      <div className="container space-y-8 py-8 sm:space-y-12 sm:py-12">
        <section
          className={`flex items-start gap-4 rounded-3xl border bg-linear-to-r p-5 shadow-sm sm:p-8 ${colors.box}`}
        >
          <span
            aria-hidden
            className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg ${colors.icon}`}
          >
            <PageIcon size={24} />
          </span>
          <div className="min-w-0">
            <h2 className={`text-lg font-bold ${colors.title}`}>
              {notice.title}
            </h2>
            <p className="mt-2 leading-relaxed">{notice.text}</p>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {articles.map((article, index) => (
            <ArticleCard
              key={article.title}
              article={article}
              number={index + 1}
            />
          ))}
        </div>

        <div className="text-center">
          <p className="text-muted text-sm">
            This is a training project. The text on this page is not legal
            advice.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <PressLink href={ROUTES.home} className={buttonStyles()}>
              Back to Home
            </PressLink>
            <PressLink
              href={otherPage.href}
              className={buttonStyles("outline")}
            >
              {otherPage.label}
            </PressLink>
          </div>
        </div>
      </div>
    </main>
  );
}
