import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Next week Bitcoin will liquidate bulls and bears in the same candle, and AI agents will sell the wreckage as a masterclass in patience.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
