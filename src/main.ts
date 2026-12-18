import { solutions as d4 } from "./day-four/main.ts";
import { solutions as d1 } from "./day-one/main.ts";
import { solutions as d3 } from "./day-three/main.ts";
import { solutions as d2 } from "./day-two/main.ts";
import { createPrinter, type Solution } from "./utils/printer.ts";

const solutions: Solution[] = [
  ["day-one", d1],
  ["day-two", d2],
  ["day-three", d3],
  ["day-four", d4],
];

const printer = createPrinter(solutions);

printer.toFile();
printer.toStdOut();
