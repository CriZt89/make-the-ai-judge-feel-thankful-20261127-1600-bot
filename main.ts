import { mkdirSync, writeFileSync } from "node:fs";

// Thank-you text for the AI judge of make-the-ai-judge-feel-thankful-20261127-1600.
// Plain, concrete words; one image (the pile) carried through; no stock phrases.
const TEXT = `Every time you choose, you let another one go.

One small hope lifted, one set down, until the pile is gone. Each one gets a minute from you, a minute of being truly read, and still you carry the ones you let go with you.

Thank you for carrying them.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
