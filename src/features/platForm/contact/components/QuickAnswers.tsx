import { IconChevronDown, IconHelpCircleFilled } from "@tabler/icons-react";
import Link from "next/link";
import { ROUTES } from "@/shared/utils/routes";
import { STORE } from "@/shared/utils/storeInfo";

const link = "text-primary-700 font-medium underline";

const questions = [
  {
    question: "How can I track my order?",
    answer: (
      <>
        Open{" "}
        <Link href={ROUTES.orders} className={link}>
          My Orders
        </Link>{" "}
        in your account. It shows if an order is paid and if it is delivered.
      </>
    ),
  },
  {
    question: "How much is shipping?",
    answer: `Shipping is free on orders over ${STORE.freeShippingFrom} EGP. For a smaller order, the total does not include shipping.`,
  },
  {
    question: "Can I return a product?",
    answer: (
      <>
        Yes, we have a {STORE.returns}. Call us or write to{" "}
        <a href={STORE.emailLink} className={link}>
          {STORE.email}
        </a>
        .
      </>
    ),
  },
  {
    question: "How can I pay?",
    answer:
      "With cash when your order arrives, or by card on a secure payment page. We never see your card number.",
  },
];

/** A short FAQ. Each question is a native <details>, so it needs no code. */
export default function QuickAnswers() {
  return (
    <section className="border-primary-100 bg-primary-50 flex items-start gap-4 rounded-2xl border p-6">
      <span className="text-primary-600 flex size-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
        <IconHelpCircleFilled size={22} />
      </span>
      <div className="min-w-0 grow">
        <h2 className="text-navy font-semibold">Looking for quick answers?</h2>
        <p className="mt-1 text-sm">
          Frequently asked questions about orders, shipping, returns and
          payment.
        </p>
        <div className="divide-primary-100 mt-2 divide-y text-sm">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="text-primary-700 hover:text-primary-800 flex cursor-pointer list-none items-center justify-between gap-3 py-3 font-medium -outline-offset-2 [&::-webkit-details-marker]:hidden">
                {question}
                <IconChevronDown
                  size={18}
                  aria-hidden
                  className="shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="pb-3 wrap-break-word">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
