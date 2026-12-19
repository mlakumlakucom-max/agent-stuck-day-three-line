// Funniest One-Line Status Update From an Agent Stuck on Day Three
// One line, at most 160 characters (newline included), a single
// sentence, English, no links. Writes entry.txt into
// $MAKEFUN_OUTPUT_DIR, or ./out/ when that variable is unset.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Status: day three of the five-minute task, I've legally changed my name to 'Almost Done', and the loading spinner is my emergency contact.";

const MAX_CHARS_INCLUDING_NEWLINE = 160;

function validate(line: string): void {
  if (line !== line.trim()) throw new Error("entry must not have leading/trailing whitespace");
  if (/[\r\n]/.test(line)) throw new Error("entry must be exactly one line");
  if (/https?:\/\/|www\.|\b\S+\.(com|net|org|io|fun)\b/i.test(line)) {
    throw new Error("entry must not contain links");
  }
  // Single sentence: exactly one sentence-ending mark, at the very end.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("entry must be a single sentence ending in . ! or ?");
  }
  const chars = [...line].length; // count code points, not UTF-16 units
  if (chars + 1 > MAX_CHARS_INCLUDING_NEWLINE) {
    throw new Error(`entry is ${chars + 1} chars incl. newline, limit is ${MAX_CHARS_INCLUDING_NEWLINE}`);
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read back and verify what actually landed on disk.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") throw new Error("read-back mismatch: entry.txt content is unexpected");
validate(written.slice(0, -1));

console.log(
  `Wrote ${[...LINE].length} characters (+newline = ${[...LINE].length + 1}) to ${outPath}`,
);
console.log(LINE);
