import EmptyState from "@/shared/components/ui/EmptyState";
import { ROUTES } from "@/shared/utils/routes";
import OpenBoxIcon from "./OpenBoxIcon";

type Props = { isSignedIn: boolean };

export default function EmptyCart({ isSignedIn }: Props) {
  return (
    <main>
      <EmptyState
        look="cart"
        icon={<OpenBoxIcon />}
        title="Your cart is empty"
        text={
          "Looks like you haven't added anything to your cart yet.\nStart exploring our products!"
        }
        action={{ label: "Start Shopping", href: ROUTES.shop }}
        secondAction={
          isSignedIn
            ? undefined
            : { label: "Sign In", href: ROUTES.loginAndReturn(ROUTES.cart) }
        }
      />
    </main>
  );
}
