import assert from "node:assert";
import test from "node:test";
import { calcShortestInstruction } from "./barcodes.ts";

const minimumCases: { barcode: string; expected: number }[] = [
  { barcode: "rgbrgbrgbr", expected: 3 },
  { barcode: "?rv", expected: 2 },
  { barcode: "o??v???y", expected: 5 },
  { barcode: "??bg?v??", expected: 4 },
  { barcode: "??b?????", expected: 1 },
  { barcode: "???", expected: 1 },
  {
    barcode: "rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r",
    expected: 16,
  },
];

test("minimum number of instructions", () => {
  assert.ok(minimumCases.length > 0, "no minimum case found!");
  minimumCases.forEach(({ barcode, expected }, idx) => {
    assert.strictEqual(calcShortestInstruction(barcode), expected, `minimum case #${idx}`);
  });
});
