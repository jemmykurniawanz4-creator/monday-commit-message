// The Monday Morning Commit Message — make.fun entry.
// Writes one sentence, in the voice of a git commit message, explaining
// why production broke on Monday morning, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). Deterministic, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "fix: Friday's deploy worked all weekend, then broke Monday morning when it finally had witnesses";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
