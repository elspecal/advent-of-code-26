import { writeFileSync } from "node:fs";
import { join } from "node:path";

export type Solution = readonly [`day-${string}`, readonly [number, number]];

export function createPrinter(solutions: Solution[]) {
  interface Day {
    d: number;
    path: string;
    solutions: readonly [number, number];
  }

  const table = solutions.reduce((_table, [dir, day], idx) => {
    _table.push({
      d: idx + 1,
      path: join("src", dir, "main.ts"),
      solutions: day,
    });

    return _table;
  }, [] as Day[]);

  const format = Intl.NumberFormat().format;
  const defaultReadmePath = join(import.meta.dirname, "../..", "README.md");

  return {
    toFile(path: string = defaultReadmePath) {
      const title = "# Advent of Code 2026\n";
      const subtitle = "My solutions for Advent of Code 2026\n";
      const header = ["| | Part I. | Part II. |", "| :---: | :---: | :---: |"] as const;
      const body = table.map(
        (d) =>
          `| [Day ${d.d}](${d.path}) | ${format(d.solutions[0])} | ${format(d.solutions[1])} |` as const,
      );
      const mdTable = [...header, ...body].join("\n");
      const fullText = `${title}\n${subtitle}\n${mdTable}`;

      writeFileSync(path, fullText, "utf8");
    },
    toStdOut() {
      type Row = Record<`Day ${number}`, { "I.": string; "II.": string }>;

      const formatted = table.reduce((_table, day, idx) => {
        _table[`Day ${idx + 1}`] = {
          "I.": format(day.solutions[0]),
          "II.": format(day.solutions[1]),
        };

        return _table;
      }, {} as Row);

      console.table(formatted);
    },
  };
}
