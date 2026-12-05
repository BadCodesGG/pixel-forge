import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ViewDock } from "./Editor";
import { ABOUT_ID, goToAbout } from "./aboutLink";

const noop = () => {};
const dock = (fullscreen: boolean) =>
  renderToStaticMarkup(
    createElement(ViewDock, {
      canUndo: false,
      canRedo: false,
      onUndo: noop,
      onRedo: noop,
      showGrid: true,
      showMinimap: true,
      onFit: noop,
      onZoom: noop,
      onToggleGrid: noop,
      onToggleMinimap: noop,
      fullscreen,
      onToggleFullscreen: noop,
      onLevels: noop,
      onHelp: noop,
      onAbout: noop,
    }),
  );

/** The dock's About button, as markup. */
const aboutButton = (html: string) => html.match(/<button[^>]*>(?:(?!<\/button>)[\s\S])*>About<\/span><\/button>/)?.[0];

describe("the About button in the top dock", () => {
  it("is in the build-mode dock and enabled while the page can scroll", () => {
    const button = aboutButton(dock(false));
    expect(button).toBeDefined();
    expect(button).not.toMatch(/\sdisabled=""/);
    expect(button).toMatch(/title="About Pixel Forge, under the game"/);
  });

  it("is disabled in fullscreen, where the page is locked to the game", () => {
    expect(aboutButton(dock(true)) ?? "no About button").toMatch(/\sdisabled=""/);
  });
});

describe("goToAbout", () => {
  it("scrolls the About copy to the top and moves focus onto it", () => {
    const el = { scrollIntoView: vi.fn(), focus: vi.fn() };
    const doc = { getElementById: vi.fn(() => el) } as unknown as Document;
    goToAbout(doc);
    expect(doc.getElementById).toHaveBeenCalledWith(ABOUT_ID);
    expect(el.scrollIntoView).toHaveBeenCalledWith({ block: "start" });
    expect(el.focus).toHaveBeenCalledWith({ preventScroll: true });
  });

  it("does nothing when the copy is not on the page", () => {
    const doc = { getElementById: () => null } as unknown as Document;
    expect(() => goToAbout(doc)).not.toThrow();
  });
});
