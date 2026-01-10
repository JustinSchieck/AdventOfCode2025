import { fileURLToPath } from "url";
import { dirname } from "path";
import { runDay } from "../utils/runner.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Solves part 1 of the puzzle
 * @param {any} data - The parsed input data
 * @returns {number|string} The solution to part 1
 */
function solvePart1(data) {
  let startPosition = 50;
  let count = 0;

  for (let i = 0; i < data.length; i++) {
    const direction = data[i][0];
    const distance = parseInt(data[i].substring(1));

    if (direction === "L") {
      startPosition = (((startPosition - distance) % 100) + 100) % 100;
    } else if (direction === "R") {
      startPosition = (startPosition + distance) % 100;
    }
    if (startPosition === 0) {
      count++;
    }
  }

  return count;
}

/**
 * Solves part 2 of the puzzle
 * @param {any} data - The parsed input data
 * @returns {number|string} The solution to part 2
 */
function solvePart2(data) {
  let position = 50;
  let count = 0;

  for (let i = 0; i < data.length; i++) {
    const direction = data[i][0];
    const distance = parseInt(data[i].substring(1));

    // For each rotation, simulate each click and count when we land on 0
    for (let click = 1; click <= distance; click++) {
      if (direction === "R") {
        position = (position + 1) % 100;
      } else {
        position = (((position - 1) % 100) + 100) % 100;
      }

      if (position === 0) {
        count++;
      }
    }
  }

  return count;
}

runDay(1, solvePart1, solvePart2, __dirname);
