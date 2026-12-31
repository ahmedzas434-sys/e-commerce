import { IconHeadsetFilled } from "@tabler/icons-react";
import PageBanner from "@/shared/components/ui/PageBanner";
import ContactForm from "../components/ContactForm";
import ContactInfo from "../components/ContactInfo";
import QuickAnswers from "../components/QuickAnswers";

export default function ContactScreen() {
  return (
    <main className="bg-page">
      <PageBanner
        height="short"
        title="Contact Us"
        subtitle="We'd love to hear from you. Get in touch with our team."
        icon={<IconHeadsetFilled size={36} />}
      />
      {/* On a phone the cards come first, then the form. */}
      <div className="container grid items-start gap-8 py-12 lg:grid-cols-3">
        <ContactInfo />
        <div className="min-w-0 space-y-6 lg:col-span-2">
          <ContactForm />
          <QuickAnswers />
        </div>
      </div>
    </main>
  );
}
