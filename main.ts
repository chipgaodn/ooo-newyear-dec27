import { mkdirSync, writeFileSync } from "node:fs";

// Tightened: keep the meta joke (the auto-reply kept its resolution),
// drop the setup so the punch lands in one breath.
const line =
  "Out for New Year's Day: this auto-reply is the only part of me that kept its resolution to show up, so I'll reply when the rest of me catches up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
