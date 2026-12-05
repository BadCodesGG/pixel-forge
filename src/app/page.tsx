import EditorShell from "@/components/EditorShell";
import { HomeCopy, SiteFooter } from "@/components/HomeCopy";
import { UI } from "@/design/tokens";
import { JsonLd } from "@/lib/seo-kit";
import { homeJsonLd, homeMetadata } from "./seo";

export const metadata = homeMetadata;

/**
 * A Server Component: no browser work here, it renders the client shell that
 * owns the canvas. Later this is where a shared level's DTO gets fetched.
 *
 * THE GAME FILLS THE FIRST SCREEN. The stage is exactly one viewport tall
 * (100svh, the height with the mobile browser bar showing, so it never resizes
 * while the bar slides) with no max-width container, page header or card
 * around the play area, because all three are what made this read as a web
 * page with a game embedded in it rather than as a game. The wordmark lives in
 * a floating dock inside the editor, so it can get out of the way when you
 * press play.
 *
 * Below the stage, HomeCopy carries the page's one <h1> and the About, How it
 * works and FAQ copy, server-rendered and visible. The page scrolls to it only
 * in build mode: while a level is playing or the game is fullscreen, the
 * Editor sets data-pf-lock and globals.css turns scrolling off, so a swipe or
 * a key can never move the game.
 *
 * The keyboard hints that used to live up here are on every control as a title
 * attribute, next to the thing they act on.
 */
export default function Home() {
  return (
    <>
      <main style={{ background: UI.bgDeep }}>
        <JsonLd data={homeJsonLd} />
        <section
          id="editor"
          aria-label="Level editor"
          data-pf-stage="true"
          style={{ position: "relative", height: "100svh", overflow: "hidden", background: UI.bgDeep }}
        >
          <EditorShell />
        </section>
        <HomeCopy />
      </main>
      <SiteFooter />
    </>
  );
}
