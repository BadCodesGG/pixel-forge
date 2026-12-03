import { describe, expect, it } from "vitest";
import { BRAND } from "@/branding";
import { VISUALLY_HIDDEN } from "@/design/tokens";
import { homeMetadata, jsonLdHtml, metadata, videoGameJsonLd } from "./seo";
import robots from "./robots";
import sitemap from "./sitemap";

describe("title and description", () => {
  it("uses the searchable title in the page, Open Graph and twitter", () => {
    expect(BRAND.title).toBe("Pixel Forge \u00b7 browser platformer level editor");
    expect(metadata.title).toBe(BRAND.title);
    expect((metadata.openGraph as Record<string, unknown>).title).toBe(BRAND.title);
    expect((metadata.twitter as Record<string, unknown>).title).toBe(BRAND.title);
  });

  it("uses one description in the page, Open Graph and twitter", () => {
    expect(metadata.description).toBe(BRAND.description);
    expect((metadata.openGraph as Record<string, unknown>).description).toBe(BRAND.description);
    expect((metadata.twitter as Record<string, unknown>).description).toBe(BRAND.description);
  });

  it("keeps the product name as the site name", () => {
    expect((metadata.openGraph as Record<string, unknown>).siteName).toBe(BRAND.name);
  });
});

describe("share metadata", () => {
  it("sets metadataBase and a self canonical on the home page only", () => {
    expect(String(metadata.metadataBase)).toBe("https://pixel.badcodes.dev/");
    expect(homeMetadata.alternates?.canonical).toBe("/");
    // The root layout's would be inherited by every page, the 404 included.
    expect(metadata.alternates).toBeUndefined();
    expect(metadata.openGraph).not.toHaveProperty("url");
  });

  it("escapes the JSON-LD so no string in it can close its script tag", () => {
    const html = jsonLdHtml({ name: "</script><b>" });
    expect(html).not.toContain("<");
    expect(JSON.parse(html)).toEqual({ name: "</script><b>" });
  });

  it("sets Open Graph with the 1200x630 image and alt", () => {
    const og = metadata.openGraph as Record<string, unknown>;
    expect(og.type).toBe("website");
    expect(og.siteName).toBe("Pixel Forge");
    expect(og.locale).toBe("en_US");
    expect(og.images).toEqual([
      { url: "/og.jpg", width: 1200, height: 630, alt: BRAND.ogAlt },
    ]);
  });

  it("sets a large-image twitter card with the same image", () => {
    const tw = metadata.twitter as Record<string, unknown>;
    expect(tw.card).toBe("summary_large_image");
    expect(tw.images).toEqual((metadata.openGraph as { images: unknown }).images);
  });

  it("has no em dash in crawler-visible copy", () => {
    expect(JSON.stringify([metadata, videoGameJsonLd, BRAND])).not.toContain("\u2014");
  });
});

describe("JSON-LD", () => {
  it("is a VideoGame with the required fields", () => {
    expect(videoGameJsonLd["@context"]).toBe("https://schema.org");
    expect(videoGameJsonLd["@type"]).toBe("VideoGame");
    expect(videoGameJsonLd.name).toBe("Pixel Forge");
    expect(videoGameJsonLd.url).toBe("https://pixel.badcodes.dev");
    expect(videoGameJsonLd.description).toBe(BRAND.description);
    expect(videoGameJsonLd.applicationCategory).toBe("GameApplication");
    expect(videoGameJsonLd.operatingSystem).toBe("Any (web browser)");
    expect(videoGameJsonLd.genre).toEqual(["Platformer", "Level editor"]);
    expect(videoGameJsonLd.gamePlatform).toBe("Web browser");
    expect(videoGameJsonLd.author.url).toBe("https://badcodes.dev");
  });

  it("keeps the Person author and names BadCodes as the publisher", () => {
    expect(videoGameJsonLd.author).toEqual({
      "@type": "Person",
      "@id": "https://badcodes.dev/#person",
      name: "Layth Abdelqader",
      url: "https://badcodes.dev",
    });
    expect(videoGameJsonLd.publisher).toEqual({
      "@type": "Organization",
      name: "BadCodes",
      url: "https://badcodes.dev",
    });
  });

  it("links the author and the case study", () => {
    expect(videoGameJsonLd.author["@id"]).toBe("https://badcodes.dev/#person");
    expect(videoGameJsonLd.subjectOf.url).toBe("https://badcodes.dev/work/pixel-forge");
    expect(videoGameJsonLd.image).toBe("https://pixel.badcodes.dev/og.jpg");
    // No contact address, price or rating: none is true of a free app, and an address invites scraping.
    for (const key of ["email", "offers", "aggregateRating"]) expect(videoGameJsonLd).not.toHaveProperty(key);
    expect(JSON.stringify(videoGameJsonLd)).not.toMatch(/\w@\w/);
  });
});

describe("home page heading", () => {
  it("has a heading and an intro that name the product", () => {
    expect(BRAND.homeHeading).toBe("Pixel Forge: a browser platformer level editor");
    expect(BRAND.homeIntro).toBe(
      "Pixel Forge is a level editor and platformer that runs in your browser. Draw a course with terrain, coins, enemies and warp pipes, then press play to test it straight away.",
    );
  });

  it("keeps the copy ASCII apart from the title's one middle dot", () => {
    // Plain ASCII, per CONTRIBUTING.md. The title's dot is escaped in source, so the source stays ASCII.
    const isAscii = (s: string) => [...s].every((c) => c.charCodeAt(0) >= 0x20 && c.charCodeAt(0) < 0x7f);
    expect(isAscii(BRAND.homeHeading + BRAND.homeIntro)).toBe(true);
    expect(isAscii(BRAND.title.replace(String.fromCharCode(0xb7), "-"))).toBe(true);
  });

  it("hides the heading visually with an inline box, not a utility class", () => {
    expect(VISUALLY_HIDDEN).toMatchObject({ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" });
  });
});

describe("credit", () => {
  it("carries the case study href and the exact wording", () => {
    expect(BRAND.credit.href).toBe("https://badcodes.dev/work/pixel-forge");
    expect(BRAND.credit.rel).toBe("author");
    expect(BRAND.credit.text).toBe("built by badcodes");
  });
});

describe("robots and sitemap", () => {
  it("points at the sitemap and lists the home route absolutely", () => {
    expect(robots().sitemap).toBe("https://pixel.badcodes.dev/sitemap.xml");
    expect(sitemap().map((e) => e.url)).toEqual(["https://pixel.badcodes.dev/"]);
  });
});
