import { fileURLToPath } from "url";
import { dirname } from "path";
import { runDay } from "../utils/runner.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DIRECTIONS = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

function countAdjacentRolls(grid, row, col) {
  let adjacentRolls = 0;

  for (const [dr, dc] of DIRECTIONS) {
    const newRow = row + dr;
    const newCol = col + dc;

    if (
      newRow >= 0 &&
      newRow < grid.length &&
      newCol >= 0 &&
      newCol < grid[newRow].length &&
      grid[newRow][newCol] === "@"
    ) {
      adjacentRolls++;
    }
  }

  return adjacentRolls;
}

/**
 * Solves part 1 of the puzzle
 * @param {any} data - The parsed input data
 * @returns {number|string} The solution to part 1
 */
function solvePart1(data) {
  const grid = data;
  let accessibleCount = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col] === "@") {
        if (countAdjacentRolls(grid, row, col) < 4) {
          accessibleCount++;
        }
      }
    }
  }

  return accessibleCount;
}

/**
 * Solves part 2 of the puzzle
 * @param {any} data - The parsed input data
 * @returns {number|string} The solution to part 2
 */
function solvePart2(data) {
  const grid = data.map((row) => row.split(""));
  let totalRemoved = 0;

  while (true) {
    const toRemove = [];

    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[row].length; col++) {
        if (grid[row][col] === "@") {
          if (countAdjacentRolls(grid, row, col) < 4) {
            toRemove.push([row, col]);
          }
        }
      }
    }

    if (toRemove.length === 0) break;

    for (const [row, col] of toRemove) {
      grid[row][col] = ".";
    }

    totalRemoved += toRemove.length;
  }

  return totalRemoved;
}

runDay(4, solvePart1, solvePart2, __dirname);
