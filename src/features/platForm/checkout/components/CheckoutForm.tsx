import { zodResolver } from "@hookform/resolvers/zod";
import { useState, type FormEvent } from "react";
import { useForm } from "react-hook-form";
import { useAddresses } from "@/shared/hooks/useAddresses";
import type { CartResponse } from "@/shared/types/cart";
import type { ShippingAddress } from "@/shared/types/order";
import type { usePlaceOrder } from "../hooks/usePlaceOrder";
import {
  newAddressSchema,
  type NewAddress,
  type PaymentMethod,
} from "../schema/checkoutSchema";
import CheckoutSummary from "./CheckoutSummary";
import PaymentCard from "./PaymentCard";
import ShippingCard, { NEW_ADDRESS } from "./ShippingCard";

/** The boxes of the page. CheckoutSkeleton uses them too. */
export const checkoutLayout = {
  columns: "grid items-start gap-8 lg:grid-cols-3",
  cards: "min-w-0 space-y-8 lg:col-span-2",
};

type Props = {
  cart: CartResponse;
  order: ReturnType<typeof usePlaceOrder>;
};

export default function CheckoutForm({ cart, order }: Props) {
  const addresses = useAddresses();
  const saved = addresses.data?.data ?? [];
  const [payment, setPayment] = useState<PaymentMethod>("cash");
  // Null until the user chooses. Then the first saved address is used.
  const [choice, setChoice] = useState<string | null>(null);
  const addressId = choice ?? saved[0]?._id ?? NEW_ADDRESS;
  const savedAddress = saved.find(({ _id }) => _id === addressId);

  const { register, handleSubmit, formState } = useForm<NewAddress>({
    defaultValues: { details: "", city: "", phone: "", saveAddress: false },
    resolver: zodResolver(newAddressSchema),
  });

  function submit(address: ShippingAddress, saveAddress: boolean) {
    const { details, city, phone } = address;
    order.placeOrder({
      address: { details, city, phone },
      saveAddress,
      payment,
      total: cart.data.totalCartPrice,
    });
  }

  function handleForm(event: FormEvent<HTMLFormElement>) {
    if (savedAddress) {
      event.preventDefault();
      submit(savedAddress, false);
      return;
    }
    // Checks the fields first, and calls submit only when they are correct.
    handleSubmit((values) => submit(values, values.saveAddress))(event);
  }

  return (
    <form
      // Our Zod messages, not the pop-ups of the browser.
      noValidate
      onSubmit={handleForm}
      className={checkoutLayout.columns}
    >
      <div className={checkoutLayout.cards}>
        <ShippingCard
          addresses={saved}
          isLoading={addresses.isPending}
          error={addresses.error?.message}
          onRetry={() => {
            // Keeps the form open, so typed text does not disappear.
            setChoice(NEW_ADDRESS);
            addresses.refetch();
          }}
          selectedId={addressId}
          onSelect={setChoice}
          register={register}
          fieldErrors={formState.errors}
        />
        <PaymentCard value={payment} onChange={setPayment} />
      </div>
      <CheckoutSummary
        cart={cart}
        payment={payment}
        isDisabled={addresses.isPending}
        isPlacing={order.isPlacing}
        error={order.error?.message}
      />
    </form>
  );
}
