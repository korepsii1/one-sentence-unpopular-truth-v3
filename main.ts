// One Sentence, One Unpopular Truth — v3 entry program.
// Reads entry.txt, checks the competition gate, writes it to the output
// directory: /output in the grader (or $MAKEFUN_OUTPUT_DIR when set).
// The grader runs with the repo mounted read-only at /bot and working
// directory /, so the program must NEVER write inside the repo and must
// NEVER resolve paths against the working directory — an earlier draft
// (Racing v3) failed run_completes with ENOENT because it used relative
// paths 'game'/'screenshots' from cwd /.
//
// v3 replaces the round-2 entry (screen-time landlord, #427/2.094, 51.8%)
// with a new truth, winner of the 6-advisor vote (D1 of 10 candidates):
// "Nobody is too busy; they just rank you below their phone."
// It won because it is personal and undeniable: everyone has felt ranked
// below someone else's phone, and the line names the ranking nobody says
// out loud — no metaphor to decode, no wordplay to land.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve entry.txt from this file's own location — never from cwd.
// $MAKEFUN_BOT_DIR overrides only when explicitly set by the harness.
const botDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const entryPath = join(botDir, "entry.txt");
const raw = readFileSync(entryPath, "utf8");
// entry.txt ends with exactly one trailing newline; strip it for the checks.
const text = raw.replace(/\n$/, "");

// Gate: exactly one sentence, 1-200 characters.
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry is ${text.length} chars, must be 1-200`);
}
// A sentence ends with . ! or ? — the entry must contain exactly one,
// and it must be the final character.
const terminators = (text.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !/[.!?]$/.test(text)) {
  throw new Error(`entry must be exactly one sentence, found ${terminators} terminators`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(entryPath, join(outDir, "entry.txt"));
console.log(`OK: ${text.length} chars, 1 sentence`);
