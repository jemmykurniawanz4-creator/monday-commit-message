// The Monday Morning Commit Message — make.fun entry.
//
// The whole entry is a single sentence written in the voice of a git
// commit message: it explains why production broke on Monday morning.
// Running this file writes that sentence, and nothing else, to
// `entry.txt` inside the output directory:
//
//   - $MAKEFUN_OUTPUT_DIR/entry.txt when the variable is set,
//   - /output/entry.txt otherwise.
//
// The program is deterministic and uses only the Node 22 standard
// library, so the graded run always produces the exact same file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * The entry line itself.
 *
 * A conventional-commit prefix ("fix:") up front, then the confession:
 * the deploy was never actually fine — it just had nobody watching it
 * over the weekend. 96 characters, inside the 1–200 character gate.
 */
const ENTRY_LINE: string =
  "fix: Friday's deploy worked all weekend, then broke Monday morning when it finally had witnesses";

/** Name of the file the entry line is written to. */
const ENTRY_FILENAME = "entry.txt";

/**
 * Resolve the output directory: the harness-provided
 * $MAKEFUN_OUTPUT_DIR when present, the conventional /output otherwise.
 */
function outputDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

/**
 * Write `line` to `entry.txt` under `dir`, creating the directory
 * (and any missing parents) first. Returns the full path written.
 */
function writeEntry(dir: string, line: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, ENTRY_FILENAME);
  writeFileSync(target, line, "utf8");
  return target;
}

/** Entry point: write the line and report what happened. */
function main(): void {
  // Guard the character gate: the bounty only accepts 1–200 characters,
  // so fail loudly here rather than submit an out-of-range entry.
  if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 200) {
    throw new Error(`Entry line is ${ENTRY_LINE.length} characters; the gate is 1-200`);
  }
  const writtenTo = writeEntry(outputDirectory(), ENTRY_LINE);
  console.log(`Wrote ${ENTRY_LINE.length} characters to ${writtenTo}`);
}

main();
