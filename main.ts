import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Changed hinge v2: dream laundry bomb, red-sock punch lands last. */
const line =
  "At 6:59 I was defusing a laundry bomb in my dream; snooze bought nine minutes to cut the red sock.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
