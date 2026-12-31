import ProfileShell from "@/features/platForm/profile/components/ProfileShell";

export default function ProfileLayout({ children }: LayoutProps<"/Profile">) {
  return <ProfileShell>{children}</ProfileShell>;
}
