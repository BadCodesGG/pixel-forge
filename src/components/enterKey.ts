export type EnterAction = "button" | "play" | "stop";

/**
 * What Enter does in the editor.
 *
 * On a focused button (or anything inside one) Enter belongs to the button: the browser presses
 * it, so the dock's About button goes to the About copy rather than starting a run. Anywhere else
 * Enter starts play from build mode and stops it while playing. Only Enter defers: the tool and
 * view shortcuts keep working after a mouse click leaves focus on a dock button.
 */
export function enterAction(target: unknown, mode: "edit" | "play"): EnterAction {
  const closest = (target as { closest?: (selector: string) => unknown } | null)?.closest;
  if (typeof closest === "function" && closest.call(target, "button")) return "button";
  return mode === "edit" ? "play" : "stop";
}
