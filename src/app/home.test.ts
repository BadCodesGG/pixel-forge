import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "./page";
import { ABOUT, FAQ, HEADLINE, HOW_IT_WORKS } from "@/lib/home-content";
import { llmsFull, llmsIndex } from "@/lib/llms-content";
import { MOVES } from "@/components/controls";
import { PARTS } from "@/format/parts";

// The home page as the server renders it: the editor is client-only (ssr: false), so this is
// exactly what a crawler without JavaScript gets.
const html = renderToStaticMarkup(createElement(Home));

/** Markup to plain text: tags dropped, the entities React writes decoded, whitespace collapsed. */
function text(markup: string): string {
  return markup
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
}

type Node = Record<string, unknown>;

function jsonLdNodes(): Node[] {
  const nodes: Node[] = [];
  for (const [, body] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const data = JSON.parse(body) as Node & { "@graph"?: Node[] };
    nodes.push(...(data["@graph"] ?? [data]));
  }
  return nodes;
}

const copy = [...ABOUT, ...HOW_IT_WORKS.flatMap((s) => [s.title, s.body]), ...FAQ.flatMap((f) => [f.question, f.answer])];

describe("home page server HTML", () => {
  it("edge 1: has exactly one <h1>, and it is visible", () => {
    const h1s = html.match(/<h1[^>]*>[\s\S]*?<\/h1>/g) ?? [];
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).not.toMatch(/clip-path|width:1px/);
    expect(text(h1s[0] ?? "").trim()).toBe(HEADLINE);
  });

  it("edge 2: the FAQPage entries equal the visible FAQ, question for question", () => {
    const faq = jsonLdNodes().find((n) => n["@type"] === "FAQPage") as
      | { mainEntity: { name: string; acceptedAnswer: { text: string } }[] }
      | undefined;
    expect(faq, "no FAQPage node").toBeDefined();
    expect(FAQ.length).toBeGreaterThanOrEqual(4);
    expect(FAQ.length).toBeLessThanOrEqual(6);
    const visible = text(html);
    expect(faq!.mainEntity.map((q) => [q.name, q.acceptedAnswer.text])).toEqual(FAQ.map((f) => [f.question, f.answer]));
    for (const { question, answer } of FAQ) {
      expect(visible).toContain(question);
      expect(visible).toContain(answer);
    }
  });

  it("shows the About and How it works copy and carries at least 300 words", () => {
    const visible = text(html);
    for (const p of ABOUT) expect(visible).toContain(p);
    for (const step of HOW_IT_WORKS) expect(visible).toContain(step.body);
    expect(visible.split(" ").filter((w) => /[A-Za-z0-9]/.test(w)).length).toBeGreaterThanOrEqual(300);
  });

  it("keeps the VideoGame and ties the site to badcodes.dev", () => {
    const nodes = jsonLdNodes();
    const site = nodes.find((n) => n["@type"] === "WebSite");
    const game = nodes.find((n) => n["@type"] === "VideoGame");
    expect(site?.isPartOf).toEqual({ "@id": "https://badcodes.dev/#website" });
    expect(site?.author).toEqual({ "@id": "https://badcodes.dev/#person" });
    expect(game?.isPartOf).toEqual({ "@id": "https://pixel.badcodes.dev/#website" });
    expect(game?.["@id"]).toBe("https://pixel.badcodes.dev/#app");
  });

  it("links back to the root site", () => {
    expect(html).toMatch(/<a [^>]*href="https:\/\/badcodes\.dev"[^>]*>Part of badcodes\.dev<\/a>/);
  });

  it("edge 5: the game stage comes first and fills one viewport; the copy follows it", () => {
    const stage = html.indexOf('data-pf-stage="true"');
    const h1 = html.indexOf("<h1");
    expect(stage).toBeGreaterThanOrEqual(0);
    expect(stage).toBeLessThan(h1);
    expect(html.slice(stage - 300, stage + 300)).toMatch(/height:100svh/);
  });

  it("is plain ASCII, has no em dash, and names no other game or franchise", () => {
    const all = [...copy, llmsIndex(), llmsFull(), html].join("\n");
    expect([...all].every((c) => c.charCodeAt(0) < 0x7f)).toBe(true);
    // A short list of names that must never appear: other games, their makers and their characters.
    expect(all).not.toMatch(/mario|nintendo|luigi|bowser|goomba|koopa|sonic|sega/i);
  });
});

// Edge 3: every factual claim in the copy, held against the code that makes it true.
function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "seo-kit" ? [] : sourceFiles(path);
    return /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}
const read = (p: string) => readFileSync(p, "utf8");
const editor = read("src/components/Editor.tsx");
const all = copy.join(" ");

describe("edge 3: the copy's claims match the code", () => {
  it("no upload, no account: no app code opens a network sink or takes a request body", () => {
    const sinks = /\bfetch\(|XMLHttpRequest|sendBeacon|new WebSocket|EventSource|<form\b/;
    expect(sourceFiles("src").filter((f) => sinks.test(read(f)))).toEqual([]);
    expect(sourceFiles("src/app").filter((f) => /export (async )?(function|const) (POST|PUT|PATCH|DELETE)\b/.test(read(f)))).toEqual([]);
    // The copy itself says "no sign-in", so it is left out of this scan.
    expect(sourceFiles("src").filter((f) => !f.endsWith("home-content.ts") && /sign-?in|signIn|password|auth\(/i.test(read(f)))).toEqual([]);
    expect(all).toContain("Nothing is uploaded");
    expect(all).toContain("There is no sign-in");
  });

  it("levels live in IndexedDB, autosave every few seconds and on leaving, and Ctrl+S saves", () => {
    expect(read("src/persistence/idb.ts")).toMatch(/openDB|indexedDB/);
    expect(read("src/persistence/idb.ts")).toContain("navigator.storage.persist()");
    expect(editor).toMatch(/if \(sessionRef\.current\?\.dirty\) void save\(\);\s*\}, 8000\)/);
    expect(editor).toContain('window.addEventListener("pagehide", onHide)');
    expect(editor).toMatch(/key\.toLowerCase\(\) === "s"\) \{\s*e\.preventDefault\(\);\s*void save\(\)/);
  });

  it("Back up writes pixel-forge-levels.json and Restore reads a .json file", () => {
    expect(editor).toContain('downloadBundle(makeBundle(docs), "pixel-forge-levels.json")');
    const dialogs = read("src/components/ui/Dialogs.tsx");
    for (const label of ['label="Back up"', 'label="Restore"', 'label="New"', 'label="Delete"', 'accept="application/json,.json"']) {
      expect(dialogs).toContain(label);
    }
    expect(all).toContain("pixel-forge-levels.json");
  });

  it("every part the copy names is a part in the editor", () => {
    const labels = PARTS.map((p) => p.label.toLowerCase()).join("|");
    for (const named of ["ground", "hard block", "brick", "ice", "platform", "slope", "spikes", "pipe", "coin", "power gem", "extra life", "walker", "shell walker", "blue warp", "orange warp", "pink warp", "white warp"]) {
      expect(labels).toContain(named);
    }
  });

  it("the tools, keys and controls the copy names are the ones the editor binds", () => {
    for (const label of ['label: "DRAW"', 'label: "RUB OUT"', 'label: "FILL"', 'label: "START"', 'label: "FINISH"']) {
      expect(editor).toContain(label);
    }
    expect(editor).toContain("if (s.mode === \"edit\") startPlay(e.shiftKey)");
    expect(editor).toContain('if (e.key === "r" || e.key === "R") s.restart()');
    expect(editor).toContain('if (e.key === "Escape") stopPlay()');
    const pad = Object.fromEntries(MOVES.map((m) => [m.label, m.pad]));
    expect(pad.GO).toBe("Stick or d-pad");
    expect(pad.JUMP).toBe("A button");
    expect(pad.RUN).toBe("B button");
    expect(read("src/components/ui/ControlsGuide.tsx")).toContain("Always show the d-pad and the jump button");
  });
});
