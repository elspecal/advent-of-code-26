import { readFileSync } from "node:fs";

const NUM_OF_WAYPOINTS = 6;

const waypoints = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 } as const;

type Waypoint = keyof typeof waypoints;

const program = readFileSync(new URL("./input.txt", import.meta.url), "utf8").trim();

function calcDistance(program: string) {
  const { distance } = program.split("").reduce(
    (state, target) => {
      const targetPosition = waypoints[target as Waypoint];
      const distanceToTarget =
        targetPosition > state.position
          ? targetPosition - state.position
          : targetPosition - state.position + NUM_OF_WAYPOINTS;

      state.position = targetPosition;
      state.distance += distanceToTarget;

      return state;
    },
    { position: 0, distance: 0 },
  );

  return distance;
}

const sortedProgram = program
  .split("")
  .toSorted((a, b) => {
    const posA = waypoints[a as Waypoint];
    const posB = waypoints[b as Waypoint];

    if (posA == posB) return 0;
    if (posA == 0) return -1;
    if (posB == 0) return 1;
    return posB - posA;
  })
  .join("");

const distance = calcDistance(program);
const longestDistance = calcDistance(sortedProgram);

export const solutions = [distance, longestDistance];
