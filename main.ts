import { promises as fsp } from "node:fs";
import * as path from "node:path";

// The judged entry: one sentence, one line, exactly as submitted.
const SHARPEST_LINE =
  "The AI now writes your client emails in your voice, then CCs you on the termination notice it drafts for your own replacement";

// Every rule the line has to satisfy lives in one place so a bad line
// fails loudly here instead of shipping a broken entry downstream.
function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(
      `entry line must be between 1 and 140 characters, but it is ${line.length}`
    );
  }
  if (line.trim() !== line) {
    throw new Error("entry line must not begin or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must contain visible characters");
  }
  for (let i = 0; i < line.length; i++) {
    const code = line.charCodeAt(i);
    if (code < 32 || code > 126) {
      throw new Error(
        `entry line must use plain printable characters, found code ${code} at position ${i}`
      );
    }
  }
}

async function main(): Promise<void> {
  validate(SHARPEST_LINE);

  const outDir = "/output";
  await fsp.mkdir(outDir, { recursive: true });
  await fsp.writeFile(path.join(outDir, "entry.txt"), SHARPEST_LINE, "utf8");

  console.log(
    `entry written to /output/entry.txt — ${SHARPEST_LINE.length} characters`
  );
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
