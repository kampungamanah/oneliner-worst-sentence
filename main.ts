/**
 * oneliner-worst-sentence
 *
 * A tiny deterministic writer: it assembles one dreaded code-review
 * sentence from three clauses and drops it where the grader looks.
 * No inputs, no clock, no dice — the output never changes.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const clauses: string[] = [
  "You renamed `userId` to `user_id` across 214 files,",
  "so I now get to read every one",
  "to find where you quietly changed who can delete an account.",
];

function destination(): string {
  const base = process.env.MAKEFUN_OUTPUT_DIR;
  return join(base && base.length > 0 ? base : "/output", "entry.txt");
}

function main(): void {
  const sentence = clauses.join(" ");
  const target = destination();
  mkdirSync(join(target, ".."), { recursive: true });
  writeFileSync(target, `${sentence}\n`, { encoding: "utf8" });
}

main();
