import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "./robots";
import { GET as indexNowKey } from "./indexnow/[key]/route";
import { GET as llmsTxtRoute } from "./llms.txt/route";
import { GET as llmsFullRoute } from "./llms-full.txt/route";
import { llmsFull, llmsIndex } from "@/lib/llms-content";
import { FAQ } from "@/lib/home-content";
import nextConfig from "../../next.config";

const BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

describe("robots", () => {
  it("edge 4: allows all 11 AI crawlers, and every group keeps the site's disallows", () => {
    const r = robots();
    const rules = [r.rules].flat();
    expect(rules.map((g) => g.userAgent)).toEqual(["*", ...BOTS]);
    for (const g of rules) {
      expect(g.allow).toBe("/");
      // The site had no disallows before; /indexnow/ is the rewrite target behind /<key>.txt.
      expect(g.disallow).toEqual(["/indexnow/"]);
    }
    expect(r.sitemap).toBe("https://pixel.badcodes.dev/sitemap.xml");
  });
});

const KEY = "0123456789abcdef0123456789abcdef";
const ctx = (key: string) => ({ params: Promise.resolve({ key }) });
const req = new Request("http://localhost/");

describe("IndexNow key route", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("edge 6: serves the key only for the key itself", async () => {
    vi.stubEnv("INDEXNOW_KEY", KEY);
    expect((await indexNowKey(req, ctx("not-the-key-at-all"))).status).toBe(404);
    const ok = await indexNowKey(req, ctx(KEY));
    expect(ok.status).toBe(200);
    expect(await ok.text()).toBe(KEY);
  });

  it("edge 6: is a 404 while INDEXNOW_KEY is unset or empty", async () => {
    vi.stubEnv("INDEXNOW_KEY", undefined as unknown as string);
    expect((await indexNowKey(req, ctx(KEY))).status).toBe(404);
    vi.stubEnv("INDEXNOW_KEY", "");
    expect((await indexNowKey(req, ctx(""))).status).toBe(404);
  });

  it("is reached from /<key>.txt by a rewrite (static routes such as /llms-full.txt still win)", async () => {
    const rewrites = await nextConfig.rewrites?.();
    expect(rewrites).toEqual([{ source: "/:key([A-Za-z0-9-]{8,128}).txt", destination: "/indexnow/:key" }]);
  });
});

describe("llms.txt and llms-full.txt", () => {
  it("follow llmstxt.org and carry the page's copy", () => {
    const index = llmsIndex();
    expect(index.startsWith("# Pixel Forge\n\n> ")).toBe(true);
    expect(index).toContain("(https://pixel.badcodes.dev/llms-full.txt)");
    const full = llmsFull();
    expect(full.startsWith("# Pixel Forge\n\n> ")).toBe(true);
    for (const { question, answer } of FAQ) {
      expect(full).toContain(`### ${question}`);
      expect(full).toContain(answer);
    }
  });

  it("are served as plain text by their own routes", async () => {
    for (const [route, body] of [
      [llmsTxtRoute, llmsIndex()],
      [llmsFullRoute, llmsFull()],
    ] as const) {
      const res = await route();
      expect(res.headers.get("content-type")).toMatch(/^text\/plain/);
      expect(await res.text()).toBe(body);
    }
  });
});
