import { BRAND } from "@/branding";

// The home page's crawlable copy: the visible About, How it works and FAQ sections, the FAQPage
// JSON-LD and llms-full.txt all read from here, so the three can never say different things.
// Every claim is backed by the code; the comment on each names where, and src/app/home.test.ts
// checks the ones a test can hold. Plain ASCII, per CONTRIBUTING.md.

/** The page's one <h1>, shown above the About copy under the editor. */
export const HEADLINE = BRAND.homeHeading;

export const ABOUT: string[] = [
  // Parts: src/format/parts.ts (tile and object labels). Tools: TOOL_META in src/components/Editor.tsx.
  // No sign-in: there is no auth code; records carry a local guest id (src/persistence/repository.ts).
  `${BRAND.name} is a level editor and platformer that runs in your browser, with no account and nothing ` +
    "to install. Draw a course out of ground, bricks, ice, one-way platforms, slopes, spikes and pipes, " +
    "drop in coins, power gems, extra lives and enemies, set where the level starts and where it " +
    "finishes, then press play and run it straight away.",
  // Autosave: the 8000 ms interval and the pagehide handler in Editor.tsx; Ctrl+S calls save().
  // Storage: IndexedDB through src/persistence/idb.ts. No network sink in src (home.test.ts).
  "Your levels are kept in this browser on your device. They save a few seconds after each change, " +
    "when you press Ctrl+S and when you leave the page. Nothing is uploaded: the site has no server " +
    "code that receives a level. To move levels to another browser, or to hand one to a friend, back " +
    "them up to a file and restore that file on the other side.",
  // Schemes: MOVES in src/components/controls.ts; the touch pad in src/components/TouchPad.tsx.
  "It plays with a keyboard, a gamepad or a touch screen. On a phone or tablet the game puts a move " +
    "pad and JUMP and RUN buttons on the screen, and the How to play panel shows the controls for " +
    "each way of playing.",
];

export const HOW_IT_WORKS: { title: string; body: string }[] = [
  {
    title: "Build",
    // TOOL_META in Editor.tsx (keys 1 to 5); the Blocks and Things rows of the part belt.
    body:
      "Pick a tool: Draw, Rub out, Fill for a whole box at once, Start or Finish (keys 1 to 5). Pick a " +
      "block or a thing from the belt along the bottom and drag across the level. Ctrl+Z undoes and " +
      "Ctrl+Shift+Z puts it back.",
  },
  {
    title: "Link warps",
    // The paired-by-colour comment and ids 120 to 123 in src/format/parts.ts.
    body:
      "Warps come in blue, orange, pink and white. Place two of the same colour anywhere in the level " +
      "and they lead to each other; each one works out which way it faces from the pipe next to it.",
  },
  {
    title: "Play",
    // startPlay(e.shiftKey) on Enter, R to restart, Escape to stop: the keydown handler in Editor.tsx.
    body:
      "Press PLAY or Enter to run the level from the start, or Shift+Enter to start where your cursor " +
      "is. R starts again, and Enter or Escape takes you back to building.",
  },
  {
    title: "Keep and share",
    // LevelShelf in src/components/ui/Dialogs.tsx: open, New, Back up, Restore, Delete.
    body:
      "Levels opens your shelf of saved levels. Open one, start a new one or delete one, Back up every " +
      "level to a single file, or Restore levels from a file someone sent you.",
  },
];

export type FaqItem = { question: string; answer: string };

export const FAQ: FaqItem[] = [
  {
    question: `Do I need an account to use ${BRAND.name}?`,
    // No auth code anywhere in src; getLocalGuestId() in src/persistence/repository.ts.
    answer:
      "No. There is no sign-in. Open the page and start building; your levels belong to this browser " +
      "on this device.",
  },
  {
    question: "Where are my levels saved?",
    // IndexedDB (src/persistence/idb.ts); requestPersistentStorage() and its Safari note in the same file.
    answer:
      "In your browser's own storage on this device, never on a server. The game asks the browser to " +
      "keep that storage, but some browsers, Safari in particular, can still clear a site's data, so " +
      "use Back up now and then to keep a copy of your levels in a file.",
  },
  {
    question: "How do I share a level with a friend?",
    // downloadBundle(..., "pixel-forge-levels.json") and parseBundle in src/persistence/transfer.ts.
    answer:
      "Open Levels and press Back up. That downloads one file, pixel-forge-levels.json, with all your " +
      "levels in it. Send the file however you like; your friend opens Levels, presses Restore and " +
      "picks it.",
  },
  {
    question: "Can I play with a gamepad or on a phone?",
    // MOVES in src/components/controls.ts; the On/Off override in src/components/ui/ControlsGuide.tsx.
    answer:
      "Yes. On a gamepad, the stick or d-pad moves, A jumps and B runs. On a touch screen the move pad " +
      "and buttons appear by themselves, and How to play has a switch to always show or always hide them.",
  },
  {
    question: "What can I put in a level?",
    // Every label in PARTS, src/format/parts.ts.
    answer:
      "Blocks: ground, hard blocks, bricks, ice, one-way platforms, slopes, spikes and pipes. Things: " +
      "coins, power gems, extra lives, two kinds of enemy (walkers and shell walkers) and four colours " +
      "of warp. Every level has one start and one finish.",
  },
];
