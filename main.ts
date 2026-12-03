// Wallet Horoscopes for Next Week — make.fun entry (program/v1).
// Writes one single-line horoscope for a crypto wallet, next week,
// to /output/entry.txt. Gate: 1-140 UTF-8 characters, at most 20 words.
// Deterministic: the text is a fixed string, so every run writes the
// same bytes to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const HOROSCOPE =
  "Mercury squares your seed phrase: you'll check the chart at 3am, sell the bottom, and call it research.";

const words = HOROSCOPE.trim().split(/\s+/);
if (words.length > 20) {
  throw new Error(`horoscope has ${words.length} words, over the 20-word limit`);
}
if (HOROSCOPE.length < 1 || HOROSCOPE.length > 140) {
  throw new Error(`horoscope is ${HOROSCOPE.length} characters, outside the 1-140 range`);
}
if (HOROSCOPE.includes("\n")) {
  throw new Error("horoscope must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HOROSCOPE + "\n", "utf8");
console.log(HOROSCOPE);
