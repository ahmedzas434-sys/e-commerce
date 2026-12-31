import type { Metadata } from "next";
import ContactScreen from "@/features/platForm/contact/screen/ContactScreen";

export const metadata: Metadata = {
  title: "Contact Us | FreshCart",
};

export default function ContactPage() {
  return <ContactScreen />;
}
