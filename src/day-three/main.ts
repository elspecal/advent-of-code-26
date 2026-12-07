import { parseInput } from "../parseInput.ts";

const map = parseInput(import.meta.dirname, { split: false });

const rowLength = map.indexOf("\n") + 1;
const colLength = (map.length + 1) / rowLength;

let treesInRow: number[] = [];
let squareCnt = 0;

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
        squareCnt++;
    });

    treesInRow.push(i);
  }
}

type Coord = readonly [number, number];

function toCoord(idx: number) {
  return [idx % rowLength, Math.trunc(idx / rowLength)] as const;
}

function isTree([x, y]: Coord) {
  return x >= 0 && y >= 0 && x < rowLength - 1 && y < colLength && map[y * rowLength + x] == "#";
}

const trees: number[] = [];
let rotatedSquareCnt = 0;

for (let i = 0; i < map.length; i++) {
  const tile = map[i];

  if (tile == "#") {
    trees.forEach((tree) => {
      const [topLeftX, topLeftY] = toCoord(tree);
      const [topRightX, topRightY] = toCoord(i);
      const h = topRightX - topLeftX;
      const v = topRightY - topLeftY;
      const bottomLeft = [topLeftX - v, topLeftY + h] as const;
      const bottomRight = [topRightX - v, topRightY + h] as const;

      if (h > 0 && isTree(bottomLeft) && isTree(bottomRight)) rotatedSquareCnt++;
    });

    trees.push(i);
  }
}

export const solutions = [squareCnt, rotatedSquareCnt];
