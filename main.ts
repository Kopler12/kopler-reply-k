// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// The worst excuse for replying "k" to a three-paragraph message.
// One line, 132 characters, landing like a punchline: the setup is earnest
// effort ("read twice, cried a little"), the twist is bureaucratic absurdity
// ("filed for emotional bankruptcy"), and the payoff spends the last letter.
const ENTRY =
  "I read all three paragraphs twice, cried a little, then my thumb filed for emotional bankruptcy and could only afford one letter: k.";

// The gate only accepts 1-280 characters of non-whitespace UTF-8 text,
// so refuse to write anything that would fail it instead of failing silently.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
