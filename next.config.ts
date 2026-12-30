import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // The API builds these two addresses itself, for the way back from the
  // payment page: /allorders after paying and /cart after going back. With
  // "paid", My Orders knows that a new order is on its way.
  redirects() {
    return [
      {
        source: "/allorders",
        destination: "/MyOrders?paid=1",
        permanent: false,
      },
      { source: "/cart", destination: "/Card", permanent: false },
    ];
  },
  images: {
    remotePatterns: [new URL("https://ecommerce.routemisr.com/**")],
  },
};

export default nextConfig;
