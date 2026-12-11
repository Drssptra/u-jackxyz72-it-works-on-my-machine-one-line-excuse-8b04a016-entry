import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Every call starts the same: 'Did you eat? I sent 3 Tupperwares of rendang, your blue jacket's still on my chair, and don't tell Dad about the Rp50k in the pocket.'";

if (line.trim().length === 0 || line.length > 200 || /[\r\n]/.test(line)) {
  throw new Error(`entry must be one non-empty line of at most 200 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
