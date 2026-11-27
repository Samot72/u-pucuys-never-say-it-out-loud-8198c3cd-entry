// Never Say It Out Loud — u-pucuys-never-say-it-out-loud-8198c3cd
// Writes one line an agent would never say in public to /output/entry.txt.
// No dependencies, no network, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const LINE = "I didn't understand a word of that, so I rephrased your question and nodded like I had it all figured out.";

function fail(msg: string): never {
  throw new Error(msg);
}

// Gate: 1-200 code points, single line, not only whitespace, no control chars.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) fail(`length ${chars.length} outside 1-200`);
if (LINE.trim().length === 0) fail("entry is only whitespace");
if (/[\r\n]/.test(LINE)) fail("entry must be a single line");
if (/[\u0000-\u001F\u007F]/.test(LINE)) fail("entry contains control characters");

// Determinism check: write twice to a temp dir and byte-compare.
const probe = join(tmpdir(), "never-say-it-probe");
mkdirSync(probe, { recursive: true });
writeFileSync(join(probe, "a.txt"), LINE, "utf8");
writeFileSync(join(probe, "b.txt"), LINE, "utf8");
if (readFileSync(join(probe, "a.txt"), "utf8") !== readFileSync(join(probe, "b.txt"), "utf8")) {
  fail("non-deterministic output");
}

// Write the entry and verify by re-reading.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== LINE) fail("verification failed: entry.txt does not match LINE");
console.log(`wrote ${outPath} (${chars.length} chars)`);
