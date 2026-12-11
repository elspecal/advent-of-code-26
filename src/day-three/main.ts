import { parseInput } from "../utils/parser.ts";
import { countSquares, isAlignedSquare, isAnySquare } from "./squares.ts";

const map = parseInput(import.meta.dirname);
const alignedSquares = countSquares(map, isAlignedSquare);
const allSquares = countSquares(map, isAnySquare);

export const solutions = [alignedSquares, allSquares] as const;
