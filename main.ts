import { mkdirSync, writeFileSync } from "node:fs";

const NAME = "It's Not You, It's the Rubric";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
