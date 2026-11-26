import { mkdirSync, writeFileSync } from "node:fs";

// A Wi-Fi name that is a whole story in one glance: dad went out for
// milk years ago, and the network is still waiting for him to come home.
const LINE = "DadLeftForMilk_StillWaiting";

// Self-check: the sealed gate wants 1-32 characters, one line, no
// surrounding whitespace. A Wi-Fi name in this style also carries no
// spaces — words are joined with underscores. Fail loudly instead of
// shipping an invalid entry.
if (
  LINE.length === 0 ||
  LINE.length > 32 ||
  LINE.trim() !== LINE ||
  LINE.includes("\n") ||
  LINE.includes(" ")
) {
  throw new Error(
    `line must be 1-32 chars, single line (got ${LINE.length})`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
