import { parseInput } from "../utils/parser.ts";
import { calcShortestInstruction, countInstructions } from "./barcodes.ts";

const barcodes = parseInput(import.meta.dirname);

const requiredInstructions = countInstructions(barcodes, calcShortestInstruction);

export const solutions = [requiredInstructions, 0] as const;
