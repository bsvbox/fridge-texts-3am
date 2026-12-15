import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Third visit tonight. You ate nothing, turned the pickle jar to the wall, and closed me gently, like that made it a decision.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line.length, line);
