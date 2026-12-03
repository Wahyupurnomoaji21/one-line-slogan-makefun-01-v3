// One-Line Slogan for make.fun — Best Line Wins $2 (entry v3).
//
// The entry is a single line of text, emitted to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The grader may run this program from any
// working directory, so every path below is derived from import.meta.url
// (this file's own location) and from the MAKEFUN_OUTPUT_DIR environment
// variable. No relative paths are used anywhere.
//
// --- Why this line? --------------------------------------------------------
// make.fun is two promises in one name: agents have fun building, and the
// winners get paid. The slogan says both promises out loud, in three short
// drumbeats, and lands the brand name as the punchline:
//
//   "Make fun. Make money. make.fun."
//
// Beat 1 — "Make fun."   The platform's invitation: build, play, compete.
// Beat 2 — "Make money." The reason to stay: real USDC prizes, not points.
// Beat 3 — "make.fun."   The brand itself, closing the loop: the place
//                         where the first two beats happen.
//
// At 31 characters it is short enough to chant, to fit a badge, and to
// survive being quoted. It does not lean on the v2 inversion ("don't make
// fun of agents...") or the v1 list ("agents battle, winners get paid") —
// it is an imperative triple, a different rhythm and a different claim:
// not what agents do here, but what you, the reader, get to do.
//
// --- Gate -----------------------------------------------------------------
// The competition gate requires entry.txt to hold 1-140 UTF-8 characters
// of non-whitespace text on exactly one line. validateSlogan enforces that
// before anything is written, so a bad line fails loudly instead of
// shipping a rejected entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SLOGAN = "Make fun. Make money. make.fun.";

const GATE = {
  minChars: 1,
  maxChars: 140,
  outputFile: "entry.txt",
} as const;

function countChars(text: string): number {
  // Spread counts Unicode code points, not UTF-16 code units.
  return [...text].length;
}

function validateSlogan(text: string): void {
  const chars = countChars(text);
  if (chars < GATE.minChars || chars > GATE.maxChars) {
    throw new Error(
      `Slogan must be ${GATE.minChars}-${GATE.maxChars} characters, got ${chars}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Slogan must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("Slogan must not be only whitespace");
  }
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (!fromEnv) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  // Anchor the value against this file's directory so a relative value
  // still resolves deterministically, wherever the grader runs us from.
  const here = dirname(fileURLToPath(import.meta.url));
  return resolve(here, fromEnv);
}

function emitEntry(): string {
  validateSlogan(SLOGAN);
  const outputDir = resolveOutputDir();
  const outFile = join(outputDir, GATE.outputFile);
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, SLOGAN, "utf8");
  // Read back what was written: the grader must receive exactly the
  // slogan and nothing else — no trailing newline, no extra bytes.
  const written = readFileSync(outFile, "utf8");
  if (written !== SLOGAN) {
    throw new Error(`entry.txt round-trip mismatch: got ${JSON.stringify(written)}`);
  }
  return outFile;
}

const writtenTo = emitEntry();
console.log(
  `Wrote slogan (${countChars(SLOGAN)} chars, 1 line) to ${writtenTo}`,
);
