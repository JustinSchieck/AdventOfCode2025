import { fileURLToPath } from "url";
import { dirname } from "path";
import { runDay } from "../utils/runner.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Checks if a number is invalid (made of a sequence repeated twice)
 * @param {number} num - The number to check
 * @returns {boolean} True if the number is invalid
 */
function isInvalidID(num) {
  const str = num.toString();
  const len = str.length;

  // Must be even length to be repeated twice
  if (len % 2 !== 0) return false;

  const half = len / 2;
  const firstHalf = str.substring(0, half);
  const secondHalf = str.substring(half);

  return firstHalf === secondHalf;
}

/**
 * Checks if a number is invalid (made of a sequence repeated at least twice)
 * @param {number} num - The number to check
 * @returns {boolean} True if the number is invalid
 */
function isInvalidIDPart2(num) {
  const str = num.toString();
  const len = str.length;

  // Try all possible pattern lengths (from 1 to half the string length)
  for (let patternLen = 1; patternLen <= len / 2; patternLen++) {
    // Only check if the pattern length divides evenly into the total length
    if (len % patternLen === 0) {
      const pattern = str.substring(0, patternLen);
      let isValid = true;

      // Check if the entire string is made of this pattern repeated
      for (let i = patternLen; i < len; i += patternLen) {
        if (str.substring(i, i + patternLen) !== pattern) {
          isValid = false;
          break;
        }
      }

      if (isValid) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Solves part 1 of the puzzle
 * @param {any} data - The parsed input data
 * @returns {number|string} The solution to part 1
 */
function solvePart1(data) {
  // Parse the input - it's all on one line, comma-separated ranges
  const ranges = data[0].split(",").map((range) => {
    const [start, end] = range.trim().split("-").map(Number);
    return { start, end };
  });

  let sum = 0;

  // Check each range for invalid IDs
  for (const { start, end } of ranges) {
    for (let id = start; id <= end; id++) {
      if (isInvalidID(id)) {
        sum += id;
      }
    }
  }

  return sum;
}

/**
 * Solves part 2 of the puzzle
 * @param {any} data - The parsed input data
 * @returns {number|string} The solution to part 2
 */
function solvePart2(data) {
  // Parse the input - it's all on one line, comma-separated ranges
  const ranges = data[0].split(",").map((range) => {
    const [start, end] = range.trim().split("-").map(Number);
    return { start, end };
  });

  let sum = 0;

  // Check each range for invalid IDs
  for (const { start, end } of ranges) {
    for (let id = start; id <= end; id++) {
      if (isInvalidIDPart2(id)) {
        sum += id;
      }
    }
  }

  return sum;
}

runDay(2, solvePart1, solvePart2, __dirname);
