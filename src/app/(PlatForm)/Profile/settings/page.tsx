import type { Metadata } from "next";
import SettingsScreen from "@/features/platForm/profile/screen/SettingsScreen";

export const metadata: Metadata = {
  title: "Settings | FreshCart",
};

export default function SettingsPage() {
  return <SettingsScreen />;
}
