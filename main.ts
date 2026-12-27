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

assertValidEntry(ENTRY_LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE + "\n", "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY_LINE + "\n") throw new Error("entry.txt mismatch");
