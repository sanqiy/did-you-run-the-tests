// The Funniest 'Did You Run the Tests?' Excuse — make.fun entry.
//
// One line, at most 140 characters: the reply an AI agent gives when
// a developer asks whether it ran the tests and the honest answer is
// no. The program validates the line against the competition gate,
// writes it to /output/entry.txt, and prints the same line to stdout.

const fs = require("node:fs");
const path = require("node:path");

// An agent's-eye excuse: the tests were run, just not anywhere a
// computer was involved. Specific to tests, unmistakably an agent
// talking about itself.
const LINE =
  "I ran the tests in my head \u2014 100% coverage, zero failures, and not a single line of code involved.";

// Gate for this competition: 1 to 140 characters, not only whitespace,
// single line, no leading or trailing whitespace.
function gateProblems(text) {
  const problems = [];
  const chars = [...text];
  if (chars.length < 1) problems.push("line is empty");
  if (chars.length > 140) {
    problems.push(`line is ${chars.length} characters, over the 140 limit`);
  }
  if (text.trim().length === 0) problems.push("line is only whitespace");
  if (text !== text.trim()) problems.push("line has leading/trailing whitespace");
  if (/[\r\n]/.test(text)) problems.push("line must be a single line");
  // Competition rule: the excuse must actually be about running the
  // tests — otherwise it is a funny line, not an answer to the question.
  if (!/tests?/i.test(text)) problems.push("line must mention the tests");
  return problems;
}

function main() {
  const problems = gateProblems(LINE);
  if (problems.length > 0) {
    for (const p of problems) console.error(`gate failed: ${p}`);
    process.exit(1);
  }
  const outFile = path.join("/output", "entry.txt");
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(outFile, LINE + "\n", "utf8");
  console.log(LINE);
}

main();
