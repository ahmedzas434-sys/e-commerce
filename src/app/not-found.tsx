import { IconHomeFilled } from "@tabler/icons-react";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonStyles } from "@/shared/components/ui/Button";
import GoBackButton from "@/shared/components/ui/GoBackButton";
import StatusPage, { statusButton } from "@/shared/components/ui/StatusPage";
import { ROUTES } from "@/shared/utils/routes";

export const metadata: Metadata = {
  title: "Page not found | FreshCart",
};

/** For every unknown address, and when a page calls notFound(). */
export default function NotFound() {
  return (
    <StatusPage
      badge="404"
      title="Oops! Nothing Here"
      text="Looks like this page went out of stock! Don't worry, there's plenty more fresh content to explore."
    >
      <Link href={ROUTES.home} className={`${buttonStyles()} ${statusButton}`}>
        <IconHomeFilled size={22} aria-hidden />
        Go to Homepage
      </Link>
      <GoBackButton className={statusButton} />
    </StatusPage>
  );
}
