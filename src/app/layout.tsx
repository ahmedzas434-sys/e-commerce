import type { Metadata } from "next";
import { Exo } from "next/font/google";
import "./globals.css";
import Providers from "@/shared/components/Providers";
import { Toaster } from "sonner";
import TopBar from "@/shared/components/layout/TopBar";
import Navbar from "@/shared/components/layout/Navbar";
import GuaranteeStrip from "@/shared/components/layout/GuaranteeStrip";
import Footer from "@/shared/components/layout/Footer";
import { getSessionUser } from "@/shared/services/session";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";
import { getSiteUrl } from "@/shared/utils/siteUrl";

const exo = Exo({
  variable: "--font-exo",
  subsets: ["latin"],
});

const homeTitle = "FreshCart | Online Shopping";

/** Used by Home, and by every page that has nothing of its own. */
export const metadata: Metadata = {
  ...pageMetadata({
    title: homeTitle,
    description:
      "FreshCart is a demo online store. Browse fashion, electronics and more, save your favorites and fill your cart.",
    path: ROUTES.home,
  }),
  metadataBase: new URL(getSiteUrl()),
  title: { default: homeTitle, template: "%s | FreshCart" },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const user = await getSessionUser();

  return (
    // The page behind the mobile menu must not scroll while the menu is open.
    <html
      lang="en"
      className={`${exo.variable} h-full antialiased has-[dialog[open]]:overflow-hidden`}
    >
      <body className="flex min-h-full flex-col">
        {/* For keyboards: hidden until the first Tab. */}
        <a
          href="#content"
          className="text-primary-700 fixed top-3 left-3 z-50 rounded-lg bg-white px-4 py-2 font-semibold shadow-lg not-focus:sr-only"
        >
          Skip to content
        </a>
        <Providers user={user}>
          <TopBar />
          <Navbar />
          {/* flex-1 keeps the footer at the bottom on short pages. The margin is
              the height of the header, which covers the top of the screen. */}
          <div
            id="content"
            tabIndex={-1}
            className="flex-1 scroll-mt-16 outline-none lg:scroll-mt-18"
          >
            {children}
          </div>
          <GuaranteeStrip />
          <Footer />
          {/* The offsets put messages below the header. */}
          <Toaster
            position="top-right"
            richColors
            offset={{ top: 128 }}
            mobileOffset={{ top: 80 }}
          />
        </Providers>
      </body>
    </html>
  );
}
