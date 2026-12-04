import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I'm late, a raccoon in a tiny hi-vis vest stopped me for a building inspection, failed my shoes, and made me retake the hallway with a permit.";

const limit = 199;

if (entry.length < 1 || entry.length > limit) {
  throw new Error(`entry length ${entry.length} is outside 1-${limit}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`characters: ${entry.length}`);
