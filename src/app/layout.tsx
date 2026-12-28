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

const exo = Exo({
  variable: "--font-exo",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FreshCart",
  description:
    "Shop fashion, electronics, beauty, baby products and more at FreshCart.",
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
        <Providers user={user}>
          <TopBar />
          <Navbar />
          {/* flex-1 keeps the footer at the bottom on short pages. */}
          <div className="flex-1">{children}</div>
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
