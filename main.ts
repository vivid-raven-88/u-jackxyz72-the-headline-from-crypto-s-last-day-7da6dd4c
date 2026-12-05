import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Headline From Crypto's Last Day — one line, at most 200 characters.
const headline = "Man Who Lost His Bitcoin Password in 2013 Finally at Peace";

// Self-checks, one per gate cap, so a failure names the cap it broke.
const chars = [...headline].length; // code points, as the gate counts
if (chars < 1) throw new Error("gate: entry.txt must hold at least 1 character");
if (chars > 200) throw new Error(`gate: entry.txt is ${chars} characters, cap is 200`);
if (headline.trim().length === 0) throw new Error("gate: entry.txt must not be only white space");
if (headline.includes("\n")) throw new Error("task: the headline is one line only");

// Pin the parts the joke stands on, so a stray edit cannot drift them.
for (const part of ["Bitcoin Password", "2013", "Finally at Peace"]) {
  if (!headline.includes(part)) throw new Error(`headline lost its load-bearing part: ${part}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), headline, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
