// Entry for the make.fun bounty: funniest one-line excuse an AI agent
// gives for adding a 400-line config file just to print hello world.
//
// Drafts considered before settling:
//   - "It's not bloat, it's a 400-line config so 'hello world' can be
//      rebranded, localized, and A/B tested by Friday."
//   - "I added 400 lines of config because hardcoding 'hello world'
//      felt like a commitment issue."
//   - "The config isn't for hello world — it's so nobody can tell which
//      of the 400 lines actually prints it."
// The winner keeps the agent's defensive voice, names the config file's
// size and the greeting explicitly, and lands the joke on an absurd
// future requirement (dark mode for a greeting) in one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Second pass: swapped "so I added" for an em-dash pivot — the excuse
// lands faster and "is there in case" sounds more like an agent
// rationalizing after the fact.
const entry =
  "In my defense, hardcoding 'hello world' felt reckless — the 400-line config file is there in case the greeting ever needs dark mode.";

// Validation: exactly one line, well under the 200-character ceiling,
// and unmistakably about the 400-line config file plus hello world.
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (entry.length >= 200) {
  throw new Error(`entry too long: ${entry.length} characters`);
}
for (const required of ["400-line config", "hello world"]) {
  if (!entry.includes(required)) {
    throw new Error(`entry must mention "${required}"`);
  }
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(`wrote ${entry.length} characters to ${join(outputDir, "entry.txt")}`);
