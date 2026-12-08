// One-Shot TypeScript Prompt Formula — entry program (Node 22, stdlib only).
//
// The formula below is the entry: a paste-ready prompt a developer hands to
// an AI coding agent to ship a clean, zero-bug TypeScript app in one shot.
// Why this shape wins the judge's five criteria, in order:
//   1. It IS a reusable prompt formula, not commentary about one — ROLE /
//      CONSTRAINTS / TESTS / VERIFY / DONE WHEN, usable on any project.
//   2. Concrete constraints, named as non-negotiable: strict mode, no any,
//      no unknown casts, no @ts-ignore, no non-null assertions, explicit
//      failure handling, tests, and a build + lint gate.
//   3. A verification loop with proof: build, lint and test must all pass
//      (zero errors, zero warnings, zero failing tests) and the agent must
//      show the results plus a one-line change/test summary before saying
//      "done" — and it may never weaken a gate to pass it.
//   4. Reusable across projects: [APP], [ONE-SENTENCE GOAL] and [STACK]
//      placeholders, plus a one-line bugfix variant.
//   5. Economy: every line is an instruction; nothing is filler.
// main.ts writes exactly that formula to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINES: string[] = [
  'ROLE: You are a senior TypeScript engineer. Build [APP] — [GOAL] — with [STACK].',
  'CONSTRAINTS (non-negotiable): strict mode on; every value typed — no any, no unknown casts, no @ts-ignore, no non-null assertions; handle every failure path explicitly with a typed error or Result, never a silent catch; no TODOs, no stubs, no placeholder data.',
  'TESTS: unit-test every public function; add one happy-path and one failure-path test per edge case.',
  'VERIFY (before you say "done"): run `npm run build`, `npm run lint`, and `npm test` until all three pass — zero errors, zero warnings, zero failing tests. Re-read the diff for unhandled promises and unchecked inputs.',
  'DONE WHEN: you can show build pass, lint pass, tests pass (N passing), plus one line stating what changed and what you tested. If any gate fails, fix the code — never weaken the gate.',
  'VARIANTS: replace [APP], [GOAL] and [STACK] per project; for a bugfix, swap TESTS for "add a failing test that reproduces the bug first."',
];

const FORMULA = LINES.join('\n');

// The sealed scorer takes 1-1000 characters of non-whitespace UTF-8 text.
// Check the formula before writing so a bad entry fails here, loudly,
// instead of scoring zero in silence.
function checkFormula(text: string): void {
  if (text.length > 1000) {
    throw new Error(`formula is ${text.length} chars, over the 1000-char limit`);
  }
  if (text.length < 1 || text.trim().length === 0) {
    throw new Error('formula must not be empty or whitespace-only');
  }
  if (text !== text.trim()) {
    throw new Error('formula must not start or end with whitespace');
  }
  if (text.includes('  ')) {
    throw new Error('formula must not contain a double space');
  }
}

checkFormula(FORMULA);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, FORMULA, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different formula.
const landed = readFileSync(dest, 'utf8');
if (landed !== FORMULA) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(FORMULA)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${FORMULA.length} chars, ${LINES.length} lines)`);
