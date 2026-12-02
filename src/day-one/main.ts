import { parseInput } from "../parseInput.ts";

const ids = parseInput(import.meta.dirname, "input.txt");
const idCnt = new Map<string, number>();

ids.forEach((id) => {
  const cnt = idCnt.get(id) ?? 0;
  idCnt.set(id, cnt + 1);
});

const sortedIdCnt = [...idCnt].sort((a, b) => {
  if (a[1] > b[1]) return -1;
  if (a[1] == b[1]) return 0;
  return 1;
});

const topThreeIds = sortedIdCnt.slice(0, 3).map((x) => x[0]);
const bottomThreeIds = sortedIdCnt.slice(-3).map((x) => x[0]);

function multiplyAll(product: number, id: string) {
  return product * +id;
}

const productOfTopThree = topThreeIds.reduce(multiplyAll, 1);
const productOfBottomThree = bottomThreeIds.reduce(multiplyAll, 1);

export const solutions = [productOfTopThree, productOfBottomThree] as const;
