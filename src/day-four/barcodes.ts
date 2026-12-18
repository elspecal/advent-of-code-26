type CalcFn = (barcode: string) => number;

export function countInstructions(barcodes: string[], calcFn: CalcFn) {
  return barcodes.reduce((sum, bc) => sum + calcFn(bc), 0);
}

export function calcShortestInstruction(barcode: string) {
  let instructionLength = 1;
  let foundShortest = false;

  while (instructionLength < barcode.length && !foundShortest) {
    let isInstructionLegit = true;

    for (let i = 0; i < barcode.length - instructionLength && isInstructionLegit; i++) {
      const colorA = barcode[i];

      if (colorA == "?") continue;

      for (
        let j = i + instructionLength;
        j < barcode.length && isInstructionLegit;
        j += instructionLength
      ) {
        const colorB = barcode[j];

        if (colorA != colorB && colorB != "?") isInstructionLegit = false;
      }
    }

    if (isInstructionLegit) foundShortest = true;
    else instructionLength++;
  }

  return instructionLength;
}
