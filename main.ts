// Standup Alibi Sprint — make.fun bounty entry.
// Contest: u-lively-coyote-81-standup-alibi-sprint-7a5a6101
// Purpose: write a single one-line excuse for missing the morning
// standup into entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const alibi =
  "Sorry I missed standup — my neighbour's parrot learned to mimic my Slack ping, so I spent 40 minutes in a meeting with a bird about seeds before I realised it wasn't you.";

const length = [...alibi].length;
// Length check: the excuse must be non-empty and fit the 1-180 limit.
if (length < 1 || length > 180 || alibi.trim().length === 0) {
  throw new Error(`entry must be 1-180 characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), alibi, "utf8");
console.log(`wrote entry.txt (${length} characters)`);
