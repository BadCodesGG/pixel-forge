/**
 * THE single source of the product's public identity.
 *
 * Everything user-visible or crawler-visible reads from here: the page <title>,
 * the PWA manifest, OG tags, the JSON-LD data, robots.txt, the sitemap and the
 * author credit in the HOW TO PLAY panel.
 *
 * WHY IT IS ONE FILE: keeping every one of those strings behind one constant
 * means the project's public identity is a one-line change, and there is
 * exactly one place to look when it needs to change.
 *
 * The rule: no character names, no franchise names, no publisher names.
 */
const NAME = "Pixel Forge";

export const BRAND = {
  /** Product name. Appears in the title bar, the manifest and the header. */
  name: NAME,
  /** Used for the PWA manifest short_name (12 chars max is the usable budget). */
  shortName: "PixelForge",
  /** The page <title>, og:title and twitter:title. The middle dot is escaped to keep the source ASCII. */
  title: `${NAME} \u00b7 browser platformer level editor`,
  /** The home page's visually hidden <h1>: the editor fills the screen, so it is for screen readers and crawlers. */
  homeHeading: `${NAME}: a browser platformer level editor`,
  /** The visually hidden intro under the home page's <h1>, server-rendered so the raw HTML says what the app is. */
  homeIntro:
    `${NAME} is a level editor and platformer that runs in your browser. Draw a course with terrain, coins, enemies and warp pipes, then press play to test it straight away.`,
  tagline: "Build a level. Play it. Send it to a friend.",
  description:
    "A level maker and platformer you can play in your browser. Build courses, test them instantly, and keep them in a file you can send to a friend.",
  /** Default nickname for a brand-new local profile. Never the OS or account name. */
  defaultAuthorName: "Builder",
  /** Where the app lives. metadataBase, canonical and the JSON-LD url all derive from this. */
  origin: "https://pixel.badcodes.dev",
  /** Share-card alt text. */
  ogAlt: "Pixel Forge: build a level, play it, send it to a friend",
  /** The author credit: shown in the HOW TO PLAY panel and linked to the case study. */
  credit: {
    text: "built by badcodes",
    href: "https://badcodes.dev/work/pixel-forge",
    rel: "author",
    siteUrl: "https://badcodes.dev",
    authorId: "https://badcodes.dev/#person",
    authorName: "Layth Abdelqader",
    /** The studio name, the JSON-LD publisher. Its url is siteUrl. */
    publisherName: "BadCodes",
  },
} as const;
