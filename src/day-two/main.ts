import { readFileSync } from "node:fs";

const NUM_OF_WAYPOINTS = 6;

const waypoints = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 } as const;

const program = readFileSync(new URL("./input.txt", import.meta.url), "utf8").trim();

const { distance } = program.split("").reduce(
  (state, target) => {
    const targetPosition = waypoints[target as keyof typeof waypoints];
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

export const solutions = [distance, 0];
