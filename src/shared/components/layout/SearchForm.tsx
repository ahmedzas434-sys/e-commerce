"use client";

import { IconSearch } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { ROUTES } from "@/shared/utils/routes";

type Props = {
  placeholder: string;
  /** "pill" is the one in the navbar, "box" the one in the mobile menu. */
  shape: "pill" | "box";
  onSearch?: () => void;
};

export default function SearchForm({ placeholder, shape, onSearch }: Props) {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = String(new FormData(event.currentTarget).get("q")).trim();
    if (!query) return;

    router.push(ROUTES.search(query));
    onSearch?.();
  }

  return (
    <search>
      {/* The action is for a search before the scripts arrive. */}
      <form
        action={ROUTES.search("")}
        onSubmit={handleSubmit}
        className="relative"
      >
        <input
          type="search"
          name="q"
          aria-label="Search products"
          placeholder={placeholder}
          className={`border-line bg-soft text-navy placeholder:text-muted focus:border-primary-600 focus:ring-primary-100 h-11.5 w-full border pr-12 pl-5 text-sm focus:ring-2 focus:outline-none ${shape === "pill" ? "rounded-full" : "rounded-xl"}`}
        />
        <button
          type="submit"
          aria-label="Search"
          className={`bg-primary-600 hover:bg-primary-700 absolute top-1/2 flex -translate-y-1/2 items-center justify-center text-white transition-colors ${shape === "pill" ? "right-1 size-9 rounded-full" : "right-2 size-8 rounded-lg"}`}
        >
          <IconSearch size={18} />
        </button>
      </form>
    </search>
  );
}
