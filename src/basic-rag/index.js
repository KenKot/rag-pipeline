import { readFile } from "node:fs/promises";

const data = await readFile("./src/docs/sam.txt", "utf8");
console.log(data);
