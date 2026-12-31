import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const LOCAL_ADDRESS = /^https?:\/\/(localhost|127\.|0\.0\.0\.0|\[::1?\])/i;

/**
 * The build writes the address of the API into the site. So the fake API of the
 * tests must never get into the real site, and the tests must never use the
 * real API. Only playwright.config.ts sets E2E_TEST_BUILD.
 */
function checkApiAddress(isTestBuild: boolean) {
  const isLocal = LOCAL_ADDRESS.test(process.env.NEXT_PUBLIC_API_URL ?? "");

  if (isTestBuild && process.env.VERCEL) {
    throw new Error("E2E_TEST_BUILD is only for tests. Remove it from Vercel.");
  }
  if (isTestBuild && !isLocal) {
    throw new Error("The tests must use the fake API on this computer.");
  }
  if (!isTestBuild && isLocal) {
    throw new Error(
      "NEXT_PUBLIC_API_URL is an address on this computer, so the real site would not work. Use the address of the Route API.",
    );
  }
}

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

export default function getConfig(phase: string): NextConfig {
  const isTestBuild = process.env.E2E_TEST_BUILD === "1";
  if (phase === PHASE_PRODUCTION_BUILD) checkApiAddress(isTestBuild);

  if (!isTestBuild) return nextConfig;

  // The test build has its own folder, so "npm start" can never open it.
  return {
    ...nextConfig,
    distDir: ".next-e2e",
    typescript: { tsconfigPath: "tsconfig.e2e.json" },
  };
}
