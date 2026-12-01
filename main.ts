// Sell Ice to a Penguin in One Line — entry for make.fun
// Writes the pitch to /output/entry.txt (the harness gate reads that file:
// UTF-8, 1-199 chars, not only whitespace) and echoes it to stdout.
// Deterministic, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "You already stand on an iceberg, but this cube comes with its own tiny umbrella — and in penguin society, umbrellas are how everyone knows you've made it.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8"); // no trailing newline: the file is exactly the line
console.log(LINE);
