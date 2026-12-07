import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your 'autonomous agent' is a cron job in a trench coat that bills by the token and still asks you to approve every step it was hired to take.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
