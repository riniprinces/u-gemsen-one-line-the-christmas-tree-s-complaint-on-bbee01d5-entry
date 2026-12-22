// One Line: The Christmas Tree's Complaint on Christmas Morning
// The tree has stood in the corner since December 1, holding a crooked
// star, blinking lights and one very precious glass pickle, running on
// a water bowl nobody remembered to refill. At 6 a.m. on Christmas
// morning, while paper tears and the cat enjoys its stocking, the tree
// finally gets its single sentence before the curb on Boxing Day.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

interface EntrySpec {
  readonly text: string;
  readonly destination: string;
  readonly maxCharacters: number;
}

const spec: EntrySpec = {
  text: "It's 6 a.m.: I held your crooked star, 200 blinking lights and Aunt May's glass pickle since Dec 1 on a dry water bowl, and the cat got a stocking while I get the curb on Boxing Day.",
  destination: "/output/entry.txt",
  maxCharacters: 200,
};

function validate(entry: EntrySpec): string[] {
  const problems: string[] = [];
  const trimmed = entry.text.trim();
  if (trimmed.length === 0) problems.push("entry is only whitespace");
  if (entry.text.length > entry.maxCharacters) {
    problems.push(`entry is ${entry.text.length} chars, limit is ${entry.maxCharacters}`);
  }
  if (/[\r\n]/.test(entry.text)) problems.push("entry spans more than one line");
  if (entry.text !== trimmed) problems.push("entry has leading or trailing space");
  return problems;
}

function publish(entry: EntrySpec): void {
  const problems = validate(entry);
  if (problems.length > 0) {
    throw new Error(`Refusing to write entry: ${problems.join("; ")}`);
  }
  const target = resolve(entry.destination);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry.text, { encoding: "utf8" });
  const report = [
    `line: ${entry.text}`,
    `characters: ${entry.text.length}/${entry.maxCharacters}`,
    `written to: ${target}`,
  ];
  for (const row of report) console.log(row);
}

publish(spec);
