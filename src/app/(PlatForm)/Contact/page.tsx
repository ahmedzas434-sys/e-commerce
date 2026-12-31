import ContactScreen from "@/features/platForm/contact/screen/ContactScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Questions about an order, a return or your account? See how to reach the FreshCart team.",
  path: ROUTES.contact,
});

export default function ContactPage() {
  return <ContactScreen />;
}
