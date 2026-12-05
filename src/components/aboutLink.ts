/** The id of the About copy under the game (HomeCopy.tsx). */
export const ABOUT_ID = "about";

/**
 * Bring the About copy under the game into view and put focus on it, so keyboard and
 * screen-reader users land where the page went. Used by the top dock's About button and the
 * How to play panel's About link, both build mode only: in play and fullscreen the page is locked.
 */
export function goToAbout(doc: Document = document): void {
  const about = doc.getElementById(ABOUT_ID);
  if (!about) return;
  about.scrollIntoView({ block: "start" });
  about.focus({ preventScroll: true });
}
