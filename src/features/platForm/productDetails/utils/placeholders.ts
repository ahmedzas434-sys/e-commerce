import { toast } from "sonner";

// TODO: the cart task (13-cart) replaces this with the real mutation.
export function addToCart(title: string, quantity: number) {
  toast.info(`Cart: coming soon (${quantity} × ${title})`);
}

// TODO: the wishlist task (12-wishlist) replaces this with the real mutation.
export function addToWishlist(title: string) {
  toast.info(`Wishlist: coming soon (${title})`);
}
