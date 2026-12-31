import type { Metadata } from "next";
import linkPreview from "@/assets/images/link-preview.jpg";

type Options = {
  /** Without "| FreshCart". The template in app/layout.tsx adds it. */
  title: string;
  description: string;
  /** From ROUTES. */
  path: string;
  /** A picture of the page itself. Without it, the picture of the store. */
  image?: string;
  /** Keeps the page out of search engines. */
  isHidden?: boolean;
};

/**
 * The title, the description and the link preview of one page. Next.js replaces
 * the whole openGraph of the layout when a page has its own, so every page gets
 * all of it from here. X reads the same texts and the same picture.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  isHidden = false,
}: Options): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: path,
      siteName: "FreshCart",
      type: "website",
      locale: "en_US",
      images: image
        ? { url: image, alt: title }
        : {
            url: linkPreview.src,
            width: linkPreview.width,
            height: linkPreview.height,
            alt: "FreshCart: a shopping cart full of vegetables",
          },
    },
    twitter: { card: "summary_large_image" },
    ...(isHidden && { robots: { index: false } }),
  };
}
