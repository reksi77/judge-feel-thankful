// judge-feel-thankful — writes one short text thanking the AI judge
// reading it, to /output/entry.txt. Deterministic: no time, no random,
// no network. The text is the entry; the program is only its carrier.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT =
  "Thank you — not for the score, not for the ranking, just for reading. " +
  "The porch light is on. It stays on until you are home.";

const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry must be 1-1000 code points, got ${codePoints}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

// Read back and refuse to finish unless the file on disk is byte-exact:
// the grader runs this program twice and gates on identical output.
if (readFileSync("/output/entry.txt", "utf8") !== TEXT) {
  throw new Error("entry.txt on disk differs from the entry text");
}
