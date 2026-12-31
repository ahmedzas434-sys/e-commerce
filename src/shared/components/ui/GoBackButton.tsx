"use client";

import { IconArrowLeft } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/shared/utils/routes";
import Button from "./Button";

type Props = { className?: string };

export default function GoBackButton({ className }: Props) {
  const router = useRouter();

  function goBack() {
    // A page opened in a new tab has nothing to go back to.
    if (window.history.length > 1) router.back();
    else router.push(ROUTES.home);
  }

  return (
    <Button variant="outline" onClick={goBack} className={className}>
      <IconArrowLeft size={22} aria-hidden />
      Go Back
    </Button>
  );
}
