import { parseInput } from "../utils/parser.ts";
import { calcShortestInstruction, countInstructions } from "./barcodes.ts";

const barcodes = parseInput(import.meta.dirname);
const barcode = parseInput(import.meta.dirname, { split: false }).replaceAll("\n", "");

const requiredInstructions = countInstructions(barcodes, calcShortestInstruction);
const requiredInstructionsP2 = calcShortestInstruction(barcode);

export const solutions = [requiredInstructions, requiredInstructionsP2] as const;
