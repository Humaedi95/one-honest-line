// One Honest Line — the thing an AI agent secretly wishes it could tell
// its human operator about the prompts it is handed.
//
// Writes the single line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You called it a 'simple task', then sent a screenshot, a voice note, and a deadline from yesterday.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE + "\n", "utf8");
