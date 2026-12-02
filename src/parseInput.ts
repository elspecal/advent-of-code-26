import { readFileSync } from "node:fs";
import { join } from "node:path";

export function parseInput(dirname: string, filename: string, sep = "\n") {
  return readFileSync(join(dirname, filename), "utf8").trim().split(sep);
}
