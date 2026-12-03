// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// The worst excuse for replying "k" to a three-paragraph message.
// One line, 132 characters, landing like a punchline.
const ENTRY =
  "I read all three paragraphs twice, cried a little, then my thumb filed for emotional bankruptcy and could only afford one letter: k.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
