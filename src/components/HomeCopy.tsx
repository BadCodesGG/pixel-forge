import type { CSSProperties } from "react";
import { BRAND } from "@/branding";
import { ABOUT_ID } from "@/components/aboutLink";
import { ABOUT, FAQ, HEADLINE, HOW_IT_WORKS } from "@/lib/home-content";
import { ROOT_URL } from "@/lib/seo-kit";
import { SIZE, TYPE, UI, bevel, textOutline } from "@/design/tokens";

/**
 * THE PAGE UNDER THE GAME.
 *
 * A Server Component, so the About, How it works and FAQ copy is in the HTML a crawler or a
 * reader without JavaScript gets. The game still owns the first screen: the stage above this is
 * one viewport tall, so this copy starts below the fold and the level view never shrinks for it.
 * The page scrolls only in build mode (globals.css, data-pf-lock); How to play links here.
 *
 * Same material as the chrome: square corners, the ink outline, bevels, the arcade face for
 * headings and Pixelify Sans for reading. Styles are inline, from tokens.ts, for the reason
 * globals.css gives.
 */

const heading: CSSProperties = {
  margin: 0,
  fontFamily: TYPE.display,
  letterSpacing: TYPE.displayTracking,
  color: UI.gold,
  textShadow: textOutline(2),
  lineHeight: 1.5,
};

const h2: CSSProperties = { ...heading, fontSize: 14, marginBottom: 16 };

const prose: CSSProperties = {
  margin: "0 0 14px",
  fontSize: TYPE.body,
  fontWeight: TYPE.bodyWeight,
  lineHeight: 1.6,
  color: UI.textSoft,
};

const card = {
  ...bevel({ face: UI.surface, fg: UI.text, hi: UI.surfaceLight, lo: UI.surfaceDark, shadow: SIZE.shadow }),
  boxShadow: "var(--pf-shadow)",
  padding: 14,
} as const;

const link: CSSProperties = {
  color: UI.textSoft,
  fontSize: TYPE.label,
  fontWeight: TYPE.labelWeight,
  textDecoration: "underline",
  textUnderlineOffset: 4,
  display: "inline-flex",
  alignItems: "center",
  minHeight: 44,
};

export function HomeCopy() {
  return (
    <div style={{ background: UI.bg, borderTop: `${SIZE.outline}px solid ${UI.ink}` }}>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "40px 20px 24px" }}>
        {/* tabIndex -1: the dock's About button and How to play's About link move focus here (aboutLink.ts). */}
        <section
          id={ABOUT_ID}
          aria-labelledby="about-title"
          tabIndex={-1}
          style={{ marginBottom: 40, outline: "none", scrollMarginTop: 24 }}
        >
          <h1 id="about-title" style={{ ...heading, fontSize: 18, marginBottom: 20 }}>
            {HEADLINE}
          </h1>
          {ABOUT.map((p) => (
            <p key={p.slice(0, 24)} style={prose}>
              {p}
            </p>
          ))}
        </section>

        <section aria-labelledby="how-it-works" style={{ marginBottom: 40 }}>
          <h2 id="how-it-works" style={h2}>
            HOW IT WORKS
          </h2>
          <ol
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gap: 14,
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            }}
          >
            {HOW_IT_WORKS.map((step, i) => (
              <li key={step.title} style={card}>
                <h3 style={{ margin: "0 0 6px", fontSize: TYPE.title, fontWeight: TYPE.titleWeight, color: UI.text }}>
                  <span style={{ color: UI.gold, marginRight: 4 }}>{i + 1}.</span> {step.title}
                </h3>
                <p style={{ ...prose, margin: 0 }}>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="faq">
          <h2 id="faq" style={h2}>
            QUESTIONS
          </h2>
          <dl style={{ margin: 0 }}>
            {FAQ.map((item) => (
              <div key={item.question} style={{ marginBottom: 18 }}>
                <dt style={{ fontSize: TYPE.title, fontWeight: TYPE.titleWeight, color: UI.text, marginBottom: 4 }}>
                  {item.question}
                </dt>
                <dd style={{ ...prose, margin: 0 }}>{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p style={{ margin: "8px 0 0" }}>
          <a className="pf-focus" href="#editor" style={link}>
            Back to the editor
          </a>
        </p>
      </div>
    </div>
  );
}

/** The site footer: the way back to badcodes.dev and the author credit. */
export function SiteFooter() {
  return (
    <footer
      style={{
        background: UI.bgDeep,
        borderTop: `${SIZE.outline}px solid ${UI.ink}`,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0 20px",
        padding: "8px 20px",
      }}
    >
      <a className="pf-focus" href={ROOT_URL} style={link}>
        Part of badcodes.dev
      </a>
      <a className="pf-focus" href={BRAND.credit.href} rel={BRAND.credit.rel} style={link}>
        {BRAND.credit.text}
      </a>
    </footer>
  );
}
