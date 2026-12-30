export type ShopFilters = {
  category?: string;
  subcategory?: string;
  brand?: string;
};

/** Adds the values that are not empty: withQuery("/Shop", { brand: id }). */
function withQuery(path: string, params: Record<string, string | undefined>) {
  const query = new URLSearchParams();
  for (const [name, value] of Object.entries(params)) {
    if (value) query.set(name, value);
  }
  // Commas are allowed here, and lists of ids are easier to read with them.
  const text = query.toString().replaceAll("%2C", ",");
  return text ? `${path}?${text}` : path;
}

// Vercel is case-sensitive, so these must match the folder names exactly.
export const ROUTES = {
  home: "/",
  shop: "/Shop",
  /** Shop with filters: shopWith({ brand: id }) gives "/Shop?brand=ID". */
  shopWith: (params: ShopFilters & { sort?: string }) =>
    withQuery("/Shop", params),
  /** Search with a word, and maybe filters. */
  search: (query: string, filters: Record<string, string> = {}) =>
    withQuery("/Search", { q: query, ...filters }),
  categories: "/Categories",
  category: (id: string) => `/Categories/${id}`,
  brands: "/Brands",
  product: (id: string) => `/ProductDetails/${id}`,
  cart: "/Card",
  checkout: "/Checkout",
  wishlist: "/Wishlist",
  orders: "/MyOrders",
  /** My Orders, right after a new order. */
  ordersPlaced: "/MyOrders?placed=1",
  profile: "/Profile",
  profileSettings: "/Profile/settings",
  profileAddresses: "/Profile/my-addresses",
  contact: "/Contact",
  terms: "/Terms",
  privacyPolicy: "/PrivacyPolicy",
  login: "/Login",
  /** Opens Login, then comes back to this path. */
  loginAndReturn: (path: string) =>
    `/Login?callbackUrl=${encodeURIComponent(path)}`,
  signUp: "/SignUp",
  forgotPassword: "/ForgotPassword",
  resetPassword: "/RestPassword",
} as const;
