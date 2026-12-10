import { mkdirSync, writeFileSync } from "node:fs";

// Call for Friday 11 Dec 2026 close. Grounded in the live check on 10 Dec 2026:
// BTC ~$50,100-50,400, +6% in 24h, reclaimed $50,000 after the Fed's 25bp
// hike to 4.25% on 9 Dec (closes: 5 Dec $43,079, 8 Dec $47,328, 9 Dec $50,306).
// $51,850 is a measured continuation above the $51,000 trigger level.
const ENTRY = `Bitcoin closes Friday at $51,850 as traders buy the Fed's 25bp hike and push it through $51,000 resistance.`;

if (!ENTRY.trim() || ENTRY.length > 160) {
  throw new Error(`Entry must be 1-160 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(ENTRY);
console.log(`\n[${ENTRY.length} chars]`);
