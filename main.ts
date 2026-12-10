import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "BTC closes Friday at $51,570 as buyers reclaim the realized-price wall after the Fed's 25bp hike sell-off reverses.";

if (!entry.trim() || entry.length > 160) {
  throw new Error("Entry must be 1-160 characters.");
}

console.log(`Entry length: ${entry.length} characters`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
