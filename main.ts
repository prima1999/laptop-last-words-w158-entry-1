// A dying laptop's last words, one line, written verbatim to /output/entry.txt.
// The battery sat at 1% for an hour and lied about it the whole time.
// Fully deterministic: stdlib only, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join as joinPath } from "node:path";

const LAST_WORDS = "I was at 1% for an hour. I lied to you for an hour.";

const OUT_DIR = "/output";
const OUT_PATH = joinPath(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, LAST_WORDS + "\n", { encoding: "utf8" });
