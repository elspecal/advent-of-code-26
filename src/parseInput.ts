import { readFileSync } from "node:fs";
import { join } from "node:path";

type Options =
  | {
      split: true;
      sep: string;
      filename?: string;
    }
  | {
      split: false;
      filename?: string;
    };

export function parseInput(
  dirname: string,
  options: { split: true; sep: string; filename?: string },
): string[];
export function parseInput(dirname: string, options: { split: false; filename?: string }): string;
export function parseInput(dirname: string): string[];
export function parseInput(
  dirname: string,
  options: Options = { split: true, sep: "\n", filename: "input.txt" },
) {
  const parsed = readFileSync(join(dirname, options.filename || "input.txt"), "utf8").trim();

  return options.split ? parsed.split(options.sep) : parsed;
}
