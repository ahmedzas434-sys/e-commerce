import { checkoutLayout } from "./CheckoutForm";
import CheckoutSummary from "./CheckoutSummary";
import PaymentCard from "./PaymentCard";
import { ShippingCardSkeleton } from "./ShippingCard";

/** The parts of CheckoutForm, with gray blocks where the data will be. */
export default function CheckoutSkeleton() {
  return (
    <div className={checkoutLayout.columns}>
      <div className={checkoutLayout.cards}>
        <ShippingCardSkeleton />
        {/* inert: a choice made here would be lost when the form appears. */}
        <div inert>
          <PaymentCard value="cash" onChange={() => {}} />
        </div>
      </div>
      <CheckoutSummary payment="cash" isDisabled isPlacing={false} />
    </div>
  );
}
