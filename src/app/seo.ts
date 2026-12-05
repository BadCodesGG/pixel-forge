import type { Metadata } from "next";
import { BRAND } from "@/branding";
import { faqPage, graph, siteId, siteNode } from "@/lib/seo-kit";
import { FAQ } from "@/lib/home-content";

/**
 * Share and search metadata, kept out of layout.tsx so a node test can import
 * it without pulling in next/font. Every string comes from BRAND.
 */
const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: BRAND.ogAlt,
};

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.origin),
  title: BRAND.title,
  description: BRAND.description,
  // No canonical or og:url here: the root layout's would be inherited by every page, the 404 included.
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    locale: "en_US",
    title: BRAND.title,
    description: BRAND.description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND.title,
    description: BRAND.description,
    images: [OG_IMAGE],
  },
};

/** The home page's own metadata: a self canonical. */
export const homeMetadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * The app's JSON-LD node: a VideoGame, since the app is a platformer with its
 * own level editor. No email, price or rating. It sits in the site's WebSite
 * node (homeJsonLd), which is part of badcodes.dev.
 */
export const videoGameJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  "@id": `${BRAND.origin}/#app`,
  isPartOf: { "@id": siteId(BRAND.origin) },
  name: BRAND.name,
  url: BRAND.origin,
  description: BRAND.description,
  applicationCategory: "GameApplication",
  operatingSystem: "Any (web browser)",
  genre: ["Platformer", "Level editor"],
  gamePlatform: "Web browser",
  image: `${BRAND.origin}/og.jpg`,
  author: {
    "@type": "Person",
    "@id": BRAND.credit.authorId,
    name: BRAND.credit.authorName,
    url: BRAND.credit.siteUrl,
  },
  publisher: {
    "@type": "Organization",
    name: BRAND.credit.publisherName,
    url: BRAND.credit.siteUrl,
  },
  subjectOf: { "@type": "WebPage", url: BRAND.credit.href },
} as const;

/**
 * The home page's graph: the pixel.badcodes.dev WebSite (part of badcodes.dev, authored by its
 * Person; both ids are defined on badcodes.dev), the game in it, and the FAQ the page shows.
 */
export const homeJsonLd = graph(
  siteNode({ url: BRAND.origin, name: BRAND.name, description: BRAND.description }),
  videoGameJsonLd,
  faqPage(FAQ),
);
