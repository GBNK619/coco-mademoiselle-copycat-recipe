import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE_TEXT =
  "Citrus-rose patchouli, 30 ml spray. In a dark glass bottle add fragrance oils: 6 drops sweet orange, 4 bergamot, 8 rose, 5 jasmine, 6 patchouli, 2 vetiver, 3 vanilla, 4 white musk. Roll gently, rest 48 hours. Add 5 ml perfumer alcohol (or high-proof vodka), rest 7 days cool and dark, shaking daily. Top up to 30 ml with alcohol, rest 3 more days. Spray pulse points. Patch-test first; keep off broken skin and away from eyes.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (fromEnv) {
    return resolve(fromEnv);
  }
  const moduleDir = dirname(fileURLToPath(import.meta.url));
  return join(moduleDir, "output");
}

function validateRecipe(text: string): void {
  if (text.length < 1 || text.length > 800) {
    throw new Error(`Recipe length must be 1..800 characters, got ${text.length}.`);
  }
  if (text.endsWith("\n")) {
    throw new Error("Recipe must not end with a newline.");
  }
  if (text !== text.trim()) {
    throw new Error("Recipe must not have leading or trailing whitespace.");
  }
}

function main(): void {
  validateRecipe(RECIPE_TEXT);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), RECIPE_TEXT, { encoding: "utf8" });
}

main();
