import { fileURLToPath } from "url";
import { dirname } from "path";
import { runDay } from "../utils/runner.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function parseRanges(data) {
  const blankLineIndex = data.indexOf("");
  const rangeLines = data.slice(0, blankLineIndex);

  return rangeLines.map((line) => {
    const [start, end] = line.split("-").map(Number);
    return { start, end };
  });
}

/**
 * Solves part 1 of the puzzle
 * @param {any} data - The parsed input data
 * @returns {number|string} The solution to part 1
 */
function solvePart1(data) {
  const ranges = parseRanges(data);
  const blankLineIndex = data.indexOf("");
  const availableIds = data.slice(blankLineIndex + 1).map(Number);

  let freshCount = 0;

  for (const id of availableIds) {
    let isFresh = false;

    for (const { start, end } of ranges) {
      if (id >= start && id <= end) {
        isFresh = true;
        break;
      }
    }

    if (isFresh) {
      freshCount++;
    }
  }

  return freshCount;
}

/**
 * Solves part 2 of the puzzle
 * @param {any} data - The parsed input data
 * @returns {number|string} The solution to part 2
 */
function solvePart2(data) {
  const ranges = parseRanges(data);

  // Merge overlapping ranges first to avoid counting duplicates
  ranges.sort((a, b) => a.start - b.start);

  const merged = [];
  let current = ranges[0];

  for (let i = 1; i < ranges.length; i++) {
    if (ranges[i].start <= current.end + 1) {
      current.end = Math.max(current.end, ranges[i].end);
    } else {
      merged.push(current);
      current = ranges[i];
    }
  }
  merged.push(current);

  // Count total IDs in merged ranges
  let totalIds = 0;
  for (const { start, end } of merged) {
    totalIds += end - start + 1;
  }

  return totalIds;
}

runDay(5, solvePart1, solvePart2, __dirname);
