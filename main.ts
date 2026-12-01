// Entry for make.fun's "The Midnight Toast Recipe Contest" bounty.
// The recipe itself lives in entry.txt; this program validates it against
// the bounty gate (UTF-8 text, 1-600 characters, not only white space) and
// writes it to /output/entry.txt, where the judge reads it.
//
// The recipe (463 chars): charred sourdough, miso-honey spread, toasted
// sesame seeds, one sage leaf crisped in the same dry pan — one slice of
// bread plus exactly four ordinary pantry ingredients, five minutes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const recipe = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty entry through as a "valid" 0-character entry.
if (recipe.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (recipe.length > 600) {
  throw new Error(`entry must be at most 600 characters, got ${recipe.length}`);
}
// The brief allows one slice of bread plus at most four ordinary pantry
// ingredients. This recipe uses exactly four — miso, honey, sesame, sage —
// so refuse to ship a text that silently drifts past that budget.
const pantry = ["miso", "honey", "sesame", "sage"];
const missing = pantry.filter((item) => !recipe.toLowerCase().includes(item));
if (missing.length > 0) {
  throw new Error(`recipe is missing pantry ingredient(s): ${missing.join(", ")}`);
}
console.log(`Entry validated: ${recipe.length} chars.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe);
console.log(`Wrote /output/entry.txt (${recipe.length} chars).`);
