import { IconFileDescriptionFilled } from "@tabler/icons-react";
import LegalPage from "@/features/platForm/legal/components/LegalPage";
import { termsArticles } from "@/features/platForm/legal/content/termsArticles";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The short rules of FreshCart, a demo store where nothing is really sold or delivered.",
  path: ROUTES.terms,
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      PageIcon={IconFileDescriptionFilled}
      notice={{
        color: "amber",
        title: "Important Notice",
        text: "FreshCart is a demo store. You can try everything, but nothing is really sold or delivered. Please read these short rules first, and use made-up details.",
      }}
      articles={termsArticles}
      otherPage={{ label: "Privacy Policy", href: ROUTES.privacyPolicy }}
    />
  );
}
