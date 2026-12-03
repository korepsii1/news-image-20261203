// News Image — 3 December 2026 (news-image-20261203)
// Copies the composed entry image to the output directory.
// The image is a 1024x1024 PNG (719,425 bytes) summing up the world's news
// of Thursday 3 December 2026 in four panels: Kim Jong Un's first state
// visit to China in 15 years (Beijing), a migrant boat sinking off
// Mauritania (at least 224 dead), Germany's €6.7bn space defence package,
// and Nvidia's chief grilled in Congress over AI chips reaching China.
// The copy is byte-for-byte: the file that goes to the judge is the file
// in this repository, so two runs always write identical bytes.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const here = dirname(fileURLToPath(import.meta.url));

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
console.log(`wrote ${join(outDir, "entry.png")}`);
