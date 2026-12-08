type Coord = readonly [number, number];
type IsTree = (r: number, c: number) => boolean;
type IsSquare = (topLeft: Coord, topRight: Coord, isTree: IsTree) => boolean;

export const isAlignedSquare: IsSquare = (topLeft, topRight, isTree) => {
  const sideLength = topRight[1] - topLeft[1];
  const bottomLeftIsTree = isTree(topLeft[0] + sideLength, topLeft[1]);
  const bottomRightIsTree = isTree(topLeft[0] + sideLength, topRight[1]);

  return topLeft[0] == topRight[0] && bottomLeftIsTree && bottomRightIsTree;
};

export const isAnySquare: IsSquare = (topLeft, topRight, isTree) => {
  const h = topRight[1] - topLeft[1];
  const v = topRight[0] - topLeft[0];

  const isRightOf = h > 0;
  const bottomLeftIsTree = isTree(topLeft[0] + h, topLeft[1] - v);
  const bottomRightIsTree = isTree(topRight[0] + h, topRight[1] - v);

  return isRightOf && bottomLeftIsTree && bottomRightIsTree;
};

export function countSquares(map: string[], isSquareFn: IsSquare) {
  const rowCount = map.length;
  const colCount = map[0].length;

  const isTree: IsTree = (r, c) =>
    r >= 0 && r < rowCount && c >= 0 && c < colCount && map[r][c] == "#";

  let topLefts: Coord[] = [];
  let squareCnt = 0;

  for (let r = 0; r < map.length; r++) {
    for (let c = 0; c < map[r].length; c++) {
      if (map[r][c] == "#") {
        const topRight = [r, c] as const;

        topLefts.forEach((topLeft) => {
          const areTreesInSquare = isSquareFn(topLeft, topRight, isTree);

          if (areTreesInSquare) squareCnt++;
        });

        topLefts.push(topRight);
      }
    }
  }

  return squareCnt;
}
