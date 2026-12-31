import { IconShieldHalfFilled } from "@tabler/icons-react";
import type { Metadata } from "next";
import LegalPage from "@/features/platForm/legal/components/LegalPage";
import { privacyArticles } from "@/features/platForm/legal/content/privacyArticles";
import { ROUTES } from "@/shared/utils/routes";

export const metadata: Metadata = {
  title: "Privacy Policy | FreshCart",
};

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
