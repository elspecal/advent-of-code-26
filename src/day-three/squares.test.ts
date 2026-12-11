import assert from "node:assert";
import test from "node:test";
import { parseInput } from "../utils/parser.ts";
import { countSquares, isAlignedSquare, isAnySquare } from "./squares.ts";

interface TestCase {
  rows: string[];
  expected: number;
}

const bigSquare = ["#...#", ".....", ".....", ".....", "#...#"];
const denseMap = ["#.###", ".##.#", "##.##", ".#.#.", ".##.#"];

const alignedCases: TestCase[] = [
  { rows: bigSquare, expected: 1 },
  { rows: [".#..#", ".....", ".....", ".#..#", "....."], expected: 1 },
  { rows: [".....", ".....", ".##..", ".##..", "....."], expected: 1 },
  { rows: denseMap, expected: 1 },
  { rows: ["#..#", ".##.", ".##.", "#..#"], expected: 2 },
  { rows: ["#...#", ".....", "..#.#", ".....", "#.#.#"], expected: 2 },
  {
    rows: ["#...#..", ".......", "..#...#", ".......", "#...#..", ".......", "..#...#"],
    expected: 2,
  },
  { rows: [".##..", ".##.#", ".....", "#.##.", "..##."], expected: 2 },
  { rows: ["#.#.#", ".....", "#.#.#", ".....", "#.#.#"], expected: 5 },
];

const anyRotationCases: TestCase[] = [
  { rows: bigSquare, expected: 1 },
  { rows: [".#...", "....#", ".....", "#....", "...#."], expected: 1 },
  { rows: ["..#..", ".....", "#...#", ".....", "..#.."], expected: 1 },
  {
    rows: ["....#..", ".......", "#......", ".......", "......#", ".......", "..#...."],
    expected: 1,
  },
  {
    rows: ["#..#..#", ".......", ".......", "#..#..#", ".......", ".......", "#..#..#"],
    expected: 6,
  },
  {
    rows: ["..#....", "....#..", ".#....#", "...#...", "#....#.", "..#....", "....#.."],
    expected: 6,
  },
  { rows: denseMap, expected: 5 },
];

const realInput = parseInput(import.meta.dirname);

test("aligned squares", (t) => {
  t.test("puzzle examples", () => {
    assert.ok(alignedCases.length > 0, "no aligned cases found");

    alignedCases.forEach(({ rows, expected }, i) => {
      assert.strictEqual(countSquares(rows, isAlignedSquare), expected, `aligned case #${i}`);
    });
  });

  t.test("golden", () => {
    assert.strictEqual(countSquares(realInput, isAlignedSquare), 309);
  });
});

test("rotated squares", (t) => {
  t.test("puzzle examples", () => {
    assert.ok(anyRotationCases.length > 0, "no rotated cases found");

    anyRotationCases.forEach(({ rows, expected }, i) => {
      assert.strictEqual(countSquares(rows, isAnySquare), expected, `rotated case #${i}`);
    });
  });

  t.test("golden", () => {
    assert.strictEqual(countSquares(realInput, isAnySquare), 1321);
  });
});
