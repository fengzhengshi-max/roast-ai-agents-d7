import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your 'autonomous agent' is a $20-a-month cron job in a trench coat, billing by the token while asking you to approve the very job it was hired to do.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
