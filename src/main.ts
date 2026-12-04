import { solutions as d1 } from "./day-one/main.ts";
import { solutions as d2 } from "./day-two/main.ts";
import { solutions as d3 } from "./day-three/main.ts";

type Row = Record<`Day ${number}`, { "I.": string; "II.": string }>;

const days = [d1, d2, d3] as const;

const allSolutions = days.reduce((solutions, [part1, part2], idx) => {
  const format = Intl.NumberFormat().format;

  solutions[`Day ${idx + 1}`] = {
    "I.": format(part1),
    "II.": format(part2),
  };

  return solutions;
}, {} as Row);

console.table(allSolutions);
