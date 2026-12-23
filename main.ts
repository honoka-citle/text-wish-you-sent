import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, framed as the text itself. It replaces the usual
// "too busy" lie with the truth underneath it — fear — and asks
// for a slower second chance instead of just apologising.
const text =
  "I wish I had sent: \"I wasn't too busy, I was scared — you mattered more than my pride did, so can we start over, slowly, and this time I'll say the hard parts out loud instead of disappearing?\"";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
