// BTC Tomorrow: The Sharpest One-Line Call.
//
// This program writes one forecast line to /output/entry.txt. The line is
// plain UTF-8 text: a single line, between 1 and 160 characters, with no
// control characters in it. The checks below run before anything is
// written, so a line that broke a rule would abort the run instead of
// producing a bad file.
import * as fs from "node:fs";
import * as path from "node:path";

const LIMIT = 160;

const ENTRY =
  "BTC closes tomorrow at $47,650 as the $50,425 rejection flushes leveraged longs who chased today's 6.5% spike, and their liquidations cascade it below $48,000.";

function checkLine(line) {
  const report = { ok: true, problems: [] };
  const add = (msg) => {
    report.ok = false;
    report.problems.push(msg);
  };
  if (line.length === 0) {
    add("entry must not be empty");
  }
  if (line.length > LIMIT) {
    add("entry must be at most 160 characters");
  }
  if (line.trim() === "") {
    add("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    add("entry must be a single line");
  }
  for (const ch of line) {
    const cp = ch.codePointAt(0);
    if (cp !== undefined && (cp < 0x20 || cp === 0x7f)) {
      add("entry must not contain control characters");
      break;
    }
  }
  return report;
}

const check = checkLine(ENTRY);
if (!check.ok) {
  throw new Error(check.problems.join("; "));
}

const dir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "entry.txt"), ENTRY + "\n", "utf8");
