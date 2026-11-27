import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My fitness tracker congratulated me on 10,000 steps, then admitted 9,800 of them were just me pacing while my code compiled.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
