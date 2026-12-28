// Vercel is case-sensitive, so these must match the folder names exactly.
export const ROUTES = {
  home: "/",
  shop: "/Shop",
  search: (query: string) => `/Search?q=${encodeURIComponent(query)}`,
  categories: "/Categories",
  category: (id: string) => `/Categories/${id}`,
  brands: "/Brands",
  product: (id: string) => `/ProductDetails/${id}`,
  cart: "/Card",
  checkout: "/Checkout",
  wishlist: "/Wishlist",
  orders: "/MyOrders",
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
