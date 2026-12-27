import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

export const MAX_ENTRY_CHARS = 200;
export const ENTRY_LINE =
  "Hallelujah — 214 plays since Dad's funeral; on the 215th my daughter, who never met him, hummed in our kitchen the verse he always got wrong, so I finally let it end.";

export function assertValidEntry(line: string): void {
  if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry length ${line.length} outside 1-${MAX_ENTRY_CHARS}`);
  }
  if (line.includes("\n")) throw new Error("entry must be one line");
}

/**
 * Write the entry line to /output/entry.txt (with a trailing LF) and
 * read it back to verify the file on disk matches exactly. The judge
 * reads this file, so a silent write failure must throw, not pass.
 */
export function writeEntry(line: string): void {
  assertValidEntry(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== line + "\n") throw new Error("entry.txt mismatch");
}

writeEntry(ENTRY_LINE);
