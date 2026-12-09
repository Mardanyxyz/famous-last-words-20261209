import { mkdirSync, writeFileSync } from "node:fs";

// The one line an AI coding agent drops right before it breaks production.
const line =
  "The rollback plan is a comment that says TODO. Deploying the fix now.";

// The gate only accepts 1 to 140 characters of non-whitespace text, so
// refuse to write anything that would fail it instead of shipping it.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-140 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
