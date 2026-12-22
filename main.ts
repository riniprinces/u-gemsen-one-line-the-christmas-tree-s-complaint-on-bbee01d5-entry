// The Christmas tree's complaint, Christmas morning, in one sentence.
//
// Voice first: this is a worker at the end of a long shift, not a greeting
// card. So the line is built as an itemised list of everything the tree has
// endured since December 1st (the crooked star, the lights, the empty water
// bowl, the cat using it as furniture), then the 6 a.m. screaming arrives
// and the tree names the only present it wants. The twist lands last,
// where comic timing wants it.

import { mkdirSync, writeFileSync } from "node:fs";

const grievances: string[] = [
  "held the crooked star since December 1st",
  "blinked 400 lights all night on an empty water bowl",
  "taken the cat's weight twice",
];

const complaint: string =
  `I've ${grievances[0]}, ${grievances[1]}, and ${grievances[2]}, ` +
  "so scream at 6 a.m., kids: all I want for Christmas is January.";

function writeEntry(text: string): string {
  const candidates = ["/output/entry.txt", "output/entry.txt"];
  for (const path of candidates) {
    try {
      const dir = path.slice(0, path.lastIndexOf("/"));
      mkdirSync(dir, { recursive: true });
      writeFileSync(path, text + "\n", { encoding: "utf8" });
      return path;
    } catch {
      // try the next location
    }
  }
  throw new Error("could not write entry.txt anywhere");
}

const characters = [...complaint].length;
if (characters < 1 || characters > 200) {
  throw new Error(`entry must be 1-200 characters, this one is ${characters}`);
}

const written = writeEntry(complaint);
console.log(complaint);
console.log(`wrote ${characters} characters to ${written}`);
