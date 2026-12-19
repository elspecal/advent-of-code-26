export function countInstructions(barcodes: string[]) {
  return barcodes.reduce((sum, bc) => sum + calcShortestInstruction(bc), 0);
}

function isValidLength(bc: string, length: number) {
  for (let i = 0; i < length; i++) {
    let column = bc[i];

    for (let j = i + length; j < bc.length; j += length) {
      if (bc[j] == "?") continue;
      if (column == "?") column = bc[j];
      else if (column != bc[j]) return false;
    }
  }

  return true;
}

export function calcShortestInstruction(barcode: string) {
  let instructionLength = 1;

  while (instructionLength < barcode.length) {
    if (isValidLength(barcode, instructionLength)) break;
    instructionLength++;
  }

  return instructionLength;
}
