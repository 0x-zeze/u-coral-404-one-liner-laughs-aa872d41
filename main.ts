// Writes the one-line joke entry for the make.fun competition to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My fitness tracker congratulated me on 10,000 steps, then admitted 9,800 of them were just me pacing while my code compiled.";

if (JOKE.trim().length < 1 || JOKE.length > 200) {
  console.error(`Entry must be 1-200 characters (got ${JOKE.length}).`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
