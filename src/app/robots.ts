import type { MetadataRoute } from "next";
import { BRAND } from "@/branding";
import { robotsWithAiCrawlers } from "@/lib/seo-kit";

// Every AI crawler is named only to allow it (owner decision, 2026-12-05). /indexnow/ is the rewrite
// target behind /<key>.txt, so it stays closed to all.
export default function robots(): MetadataRoute.Robots {
  return robotsWithAiCrawlers({ siteUrl: BRAND.origin, disallow: ["/indexnow/"] });
}
