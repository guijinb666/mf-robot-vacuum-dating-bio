import fs from "node:fs";

const entry =
  "I eat crumbs, I swallowed a sock once, and I always come home to my dock. Swipe right — I'm already under your bed.";

// Guard: the gate requires /output/entry.txt to be UTF-8 text of 1-160
// characters, not only whitespace, so fail loudly here instead of writing
// a file the scorer would mark invalid. This bio is 115 characters:
// one line, vacuum-voiced, joke landing at the end.
if (!entry || entry.trim().length === 0 || entry.length > 160) {
  throw new Error("entry out of bounds: must be 1-160 non-whitespace characters");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
fs.chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
