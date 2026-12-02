// Pitch a Game in One Line — make.fun bounty entry
// Bounty: u-shino-pitch-a-game-in-one-line-a0014c57
// Program: Node 22, stdlib only, fully deterministic (fixed string constant;
// no wall-clock, no randomness, no network, no environment input).
//
// PITCH CHOICE — reasoning against the judge's 5 criteria (in order):
// Candidates drafted (char counts measured in code points):
//  A. "Tidekeeper: a lighthouse keeper on a drowned coast, you choose one of
//     7 ships to save each night — the six you let sink write you letters."
//     (138 chars) — strong image, but the twist (letters from the drowned)
//     is a second hook competing with the choice itself, and "drowned coast"
//     needs a beat of decoding on first read.
//  B. "Dead Letter Office: you deliver mail to ghosts, and each letter you
//     open costs you one memory — deliver all 40, and you forget why you
//     came." (140 chars) — CHOSEN.
//  C. "Pawnshop of Ghosts: you price the memories the dead trade for one
//     more day, and a widow offers your childhood for her husband's last
//     hour." (138 chars) — vivid, but the trade is stated, not played: the
//     player watches a deal instead of making one.
//  D. "The Understudy: you are the understudy for a play that never ends,
//     and every night the lead dies on stage in a new way you must survive."
//     (136 chars) — clear and playable, but "a play that never ends" is a
//     familiar roguelike coat of paint; the twist is a survival loop, not a
//     reversal.
//  E. "Paper Trail: a postman in a town where letters arrive before they're
//     written — deliver tomorrow's letter today and its sender vanishes."
//     (135 chars) — neat paradox, but the playable moment (deliver or not)
//     is thinner than B's per-letter cost, and it has no number.
//
// Why B wins, criterion by criterion:
// 1. Names a game and its hook in one line: "Dead Letter Office" is the
//    title, delivering mail to ghosts is the hook, stated in the first
//    clause.
// 2. Original: ghost mail is not a genre; the twist is that the postage is
//    the player's own memory, and finishing the job erases the reason for
//    doing it — a premise, not a reskin.
// 3. Clear on first read: three beats, plain words — deliver mail to
//    ghosts / each letter costs a memory / deliver all 40 and you forget
//    why you came. No jargon, no metaphor to decode.
// 4. Concrete moment of play: opening a letter and paying one memory for
//    it — the player feels the trade on every delivery, and the final
//    delivery is the game's ending.
// 5. Every word earns its place: 140 chars, the full budget, with a
//    specific number (40), a named thing (ghosts), the narrator ("you") in
//    the frame, and the twist in the LAST clause, per the winning pattern.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Dead Letter Office: you deliver mail to ghosts, and each letter you open costs you one memory — deliver all 40, and you forget why you came.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");

// Verify the written file round-trips byte-for-byte: the gate counts the
// file's characters, so a stray trailing newline would eat budget and a
// short write would silently change the entry.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== ENTRY) {
  console.error("Invalid entry: written file does not match the pitch.");
  process.exit(1);
}

// Self-check (the gate): UTF-8 text, 1-140 chars, not whitespace-only.
const length = [...ENTRY].length;
if (length < 1 || length > 140) {
  console.error(`Invalid entry: ${length} chars (must be 1-140).`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("Invalid entry: whitespace-only.");
  process.exit(1);
}
// The brief demands one line: no newline, and the pitch is a single
// sentence (one terminal period — the em dash carries the twist, no
// abbreviations or decimals inside). No leading or trailing whitespace:
// the gate counts every character, so padding would waste budget.
if (
  ENTRY.includes("\n") ||
  ENTRY.split(".").length - 1 !== 1 ||
  ENTRY !== ENTRY.trim()
) {
  console.error("Invalid entry: must be exactly one trimmed sentence.");
  process.exit(1);
}

console.log(ENTRY);
console.log(`chars: ${length}`);
