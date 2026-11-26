import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIAGNOSIS =
  "Diagnosis: you outsourced your inner voice to a chatbot and are now filing a formal complaint against yourself.";

// The entry must be a single line, 1–200 characters.
if (DIAGNOSIS.length < 1 || DIAGNOSIS.length > 200) {
  throw new Error(`Diagnosis line must be 1-200 characters, got ${DIAGNOSIS.length}`);
}

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, DIAGNOSIS + "\n", "utf8");

console.log(`Wrote ${DIAGNOSIS.length} characters to ${outFile}`);
