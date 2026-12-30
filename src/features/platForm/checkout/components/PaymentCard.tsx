import { IconCash, IconCreditCard, IconWallet } from "@tabler/icons-react";
import type { PaymentMethod } from "../schema/checkoutSchema";
import ChoiceCard from "./ChoiceCard";
import FormCard from "./FormCard";

type Props = {
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
};

export default function PaymentCard({ value, onChange }: Props) {
  return (
    <FormCard icon={<IconWallet size={20} />} title="Payment Method">
      <div className="space-y-3">
        <ChoiceCard
          name="payment"
          isChecked={value === "cash"}
          onSelect={() => onChange("cash")}
          icon={<IconCash size={20} />}
          title="Cash on Delivery"
          text="Pay when your order arrives"
        />
        <ChoiceCard
          name="payment"
          isChecked={value === "card"}
          onSelect={() => onChange("card")}
          icon={<IconCreditCard size={20} />}
          title="Card"
          text="Pay on a secure payment page. We never see your card number."
        />
      </div>
    </FormCard>
  );
}
