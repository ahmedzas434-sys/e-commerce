import { IconUserFilled } from "@tabler/icons-react";
import type { ReactNode } from "react";
import PageBanner from "@/shared/components/ui/PageBanner";
import ProfileMenu from "./ProfileMenu";

type Props = { children: ReactNode };

/** The banner and the menu around every profile page. */
export default function ProfileShell({ children }: Props) {
  return (
    <main className="bg-page">
      <PageBanner
        title="My Account"
        subtitle="Manage your addresses and account settings"
        icon={<IconUserFilled size={36} />}
      />
      {/* Below lg the menu is above the page, then next to it. */}
      <div className="container grid items-start gap-8 py-8 lg:grid-cols-[18rem_1fr]">
        <ProfileMenu />
        {/* min-w-0: without it, long text makes the column too wide. */}
        <div className="min-w-0">{children}</div>
      </div>
    </main>
  );
}
