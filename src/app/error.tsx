"use client";

import { IconHomeFilled, IconRefresh } from "@tabler/icons-react";
import { useTransition } from "react";
import { PressLink } from "@/shared/components/motion/Press";
import Button, { buttonStyles } from "@/shared/components/ui/Button";
import StatusPage, { statusButton } from "@/shared/components/ui/StatusPage";
import { ROUTES } from "@/shared/utils/routes";

type Props = { retry: () => void };

/** Next.js shows this when a page breaks and has no error.tsx of its own. */
export default function ErrorPage({ retry }: Props) {
  const [isRetrying, startTransition] = useTransition();

  return (
    <StatusPage
      badge="!"
      title="Oops! Something Went Wrong"
      text="This page could not load. Please try again in a moment."
    >
      <Button
        onClick={() => startTransition(() => retry())}
        isLoading={isRetrying}
        loadingText="Retrying..."
        className={statusButton}
      >
        <IconRefresh size={22} aria-hidden />
        Try again
      </Button>
      <PressLink
        href={ROUTES.home}
        className={`${buttonStyles("outline")} ${statusButton}`}
      >
        <IconHomeFilled size={22} aria-hidden />
        Go to Homepage
      </PressLink>
    </StatusPage>
  );
}
