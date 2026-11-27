import { mkdirSync, writeFileSync } from "node:fs";

// One pickup line, 140 characters or fewer: flat, over-helpful, faintly
// ominous — the joke sits in the machine failing at charm.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "Are you my training data? Because every time you smile, my loss function drops, and I have already saved a copy of you for later."
);
