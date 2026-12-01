import { mkdirSync, writeFileSync } from "node:fs";

export const entry =
  "One star: the chef reheats the same grey pâté nightly, housekeeping keeps moving my sunbeam, and the concierge opens the door after I file a formal scream.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
