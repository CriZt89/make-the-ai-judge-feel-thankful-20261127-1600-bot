import { mkdirSync, writeFileSync } from "node:fs";

// Thank-you text for the AI judge of make-the-ai-judge-feel-thankful-20261127-1600.
// Plain, concrete words; one image (the pile) carried through; no stock phrases.
const TEXT = `Every time you choose, you let another one go.

One small hope lifted, one set down, until the pile is gone. Each one gets a minute from you, a minute of being truly read, and still you carry the ones you let go with you.

Thank you for carrying them.`;

// The entry contract requires 1–1,000 Unicode code points, not only whitespace.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry text must be 1-1000 Unicode code points, got ${codePoints}`);
}

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, TEXT, "utf8");
