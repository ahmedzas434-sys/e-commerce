import { IconHeart } from "@tabler/icons-react";
import EmptyState from "@/shared/components/ui/EmptyState";
import { ROUTES } from "@/shared/utils/routes";

type Props = { isSignedIn: boolean };

export default function EmptyWishlist({ isSignedIn }: Props) {
  const text = "Browse products and save your favorites here.";

  return (
    <main className="bg-page min-h-screen">
      <EmptyState
        look="wishlist"
        icon={<IconHeart size={36} />}
        title="Your wishlist is empty"
        text={
          isSignedIn
            ? text
            : `${text} Sign in to sync your wishlist across devices.`
        }
        action={{ label: "Browse Products", href: ROUTES.shop }}
        secondAction={
          isSignedIn
            ? undefined
            : { label: "Sign In", href: ROUTES.loginAndReturn(ROUTES.wishlist) }
        }
      />
    </main>
  );
}
