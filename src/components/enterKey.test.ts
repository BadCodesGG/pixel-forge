import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { enterAction } from "./enterKey";

/** A stand-in for the DOM node a keydown lands on: `closest` walks up to the nearest match. */
const node = (insideButton: boolean) => ({ closest: (sel: string) => (sel === "button" && insideButton ? {} : null) });
const body = node(false);
const canvas = node(false);
const aboutButton = node(true);
const labelInsideButton = node(true);

describe("Enter", () => {
  it("on a focused button (About included) is left to the button, so it presses it", () => {
    expect(enterAction(aboutButton, "edit")).toBe("button");
    expect(enterAction(labelInsideButton, "edit")).toBe("button");
    expect(enterAction(aboutButton, "play")).toBe("button");
  });

  it("with focus on the body or the canvas still starts play, and stops it while playing", () => {
    expect(enterAction(body, "edit")).toBe("play");
    expect(enterAction(canvas, "edit")).toBe("play");
    expect(enterAction(null, "edit")).toBe("play");
    expect(enterAction(body, "play")).toBe("stop");
  });

  it("is what the editor's key handler acts on, and the dock's About button goes to the About copy", () => {
    const editor = readFileSync("src/components/Editor.tsx", "utf8");
    expect(editor).toMatch(/const enter = enterAction\(e\.target, s\.mode\);\s*if \(enter === "button"\) return;/);
    expect(editor).toContain("onAbout={() => goToAbout()}");
    expect(editor).toMatch(/label="About"\s*onClick=\{props\.onAbout\}/);
  });
});
