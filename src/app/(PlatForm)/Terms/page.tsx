import { IconFileDescriptionFilled } from "@tabler/icons-react";
import type { Metadata } from "next";
import LegalPage from "@/features/platForm/legal/components/LegalPage";
import { termsArticles } from "@/features/platForm/legal/content/termsArticles";
import { ROUTES } from "@/shared/utils/routes";

export const metadata: Metadata = {
  title: "Terms of Service | FreshCart",
};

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
