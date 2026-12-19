import { parseInput } from "../utils/parser.ts";
import { calcShortestInstruction, countInstructions } from "./barcodes.ts";

const barcodes = parseInput(import.meta.dirname);
const barcode = barcodes.join("");

const requiredInstructions = countInstructions(barcodes);
const requiredInstructionsP2 = calcShortestInstruction(barcode);

export const solutions = [requiredInstructions, requiredInstructionsP2] as const;
