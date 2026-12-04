import { parseInput } from "../parseInput.ts";

const map = parseInput(import.meta.dirname, { split: false });
const rowLength = map.indexOf("\n") + 1;

let treesInRow: number[] = [];
let cnt = 0;

for (let i = 0; i < map.length; i++) {
  const tile = map[i];

  if (tile == "\n") treesInRow = [];
  if (tile == "#") {
    treesInRow.forEach((tree) => {
      const side = i - tree;

      if (
        i + side < map.length &&
        map[tree + side * rowLength] == "#" &&
        map[i + side * rowLength] == "#"
      )
        cnt++;
    });

    treesInRow.push(i);
  }
}

export const solutions = [cnt, 0];
