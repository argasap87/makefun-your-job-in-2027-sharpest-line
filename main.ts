// Your Job in 2027: The Sharpest Line
// Writes one single-sentence prediction about what AI does to a copywriter
// by 2027 to /output/entry.txt.
//
// The line: an AI that has learned to write client emails in the
// copywriter's own voice turns around and drafts the copywriter's own
// termination notice — and CCs them on it. Funny and chilling in one beat.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The AI now writes your client emails in your voice, then CCs you on the termination notice it drafts for your own replacement";

// Gate guard: the entry must be 1-140 characters, non-whitespace,
// a single line with no leading or trailing whitespace.
if (LINE.length < 1 || LINE.length > 140) {
  console.error(`entry must be 1-140 characters, got ${LINE.length}`);
  process.exit(1);
}
if (LINE.trim() !== LINE) {
  console.error("entry must not have leading or trailing whitespace");
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error("entry must be a single line");
  process.exit(1);
}

// Second gate: the entry must contain no doubled spaces and no control
// characters. A doubled space or a control character would silently change
// what the judge sees and make the char count dishonest.
if (LINE.includes("  ")) {
  console.error("entry must not contain doubled spaces");
  process.exit(1);
}
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  console.error("entry must not contain control characters");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
