"use client";

import { useTransition } from "react";
import ErrorState from "@/shared/components/ui/ErrorState";

type Props = { retry: () => void };

/** Next.js shows this when page.tsx could not read the category. */
export default function CategoryError({ retry }: Props) {
  const [isRetrying, startTransition] = useTransition();

  return (
    <main className="container py-16">
      <ErrorState
        message="We couldn't load this category. Please try again."
        onRetry={() => startTransition(() => retry())}
        isRetrying={isRetrying}
      />
    </main>
  );
}
