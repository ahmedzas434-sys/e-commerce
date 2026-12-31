import { redirect } from "next/navigation";
import { ROUTES } from "@/shared/utils/routes";

/** "/Profile" has no content of its own. */
export default function ProfilePage() {
  redirect(ROUTES.profileSettings);
}
