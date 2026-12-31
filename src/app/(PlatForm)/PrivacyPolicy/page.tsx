import { IconShieldHalfFilled } from "@tabler/icons-react";
import LegalPage from "@/features/platForm/legal/components/LegalPage";
import { privacyArticles } from "@/features/platForm/legal/content/privacyArticles";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Which information the FreshCart demo store uses, where it goes and what you can do about it.",
  path: ROUTES.privacyPolicy,
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      PageIcon={IconShieldHalfFilled}
      notice={{
        color: "green",
        title: "Your Privacy Matters",
        text: "This page says which information this demo store uses, where it goes and what you can do about it. Please use made-up details when you try the site.",
      }}
      articles={privacyArticles}
      otherPage={{ label: "Terms of Service", href: ROUTES.terms }}
    />
  );
}
