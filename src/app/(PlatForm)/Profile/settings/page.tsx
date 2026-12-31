import SettingsScreen from "@/features/platForm/profile/screen/SettingsScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Settings",
  description: "Change your FreshCart details and your password.",
  path: ROUTES.profileSettings,
  isHidden: true,
});

export default function SettingsPage() {
  return <SettingsScreen />;
}
