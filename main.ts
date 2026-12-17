// A houseplant, seven dry days in, finally texts back.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The betrayal is specific (a plastic fern, misted twice); the revenge is
// domestic and final (the sunny spot, reallocated to the cat by will).
const complaint =
  "Day 7, no water. You misted the fake fern twice this week, so I've changed my will: the good sunlight goes to the cat.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), complaint + "\n", "utf8");
