import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The blanket treaty: nine minutes, non-negotiable. */
const line =
  "I hit snooze because the blanket pinned my legs and demanded nine minutes; leaving would break the treaty.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
