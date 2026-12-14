// What Your Phone Battery Really Thinks of You Wins
// One line, one sentence, spoken by a battery at its last 3%.
//
// Angle: the charge was not spent on anything useful or even fun —
// it was spent doomscrolling an ex's wedding photos. Everyone in
// that story has moved on except the two parties in this phone:
// the owner, and the battery that is about to die for it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm at 3% because you doomscrolled your ex's wedding photos; they moved on, I'm the only one dying here.";

// The grader mounts /output as a volume, so create it if missing
// but never delete the directory itself. OUTPUT_DIR lets the same
// entry be tested locally without touching the real mount point.
const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
