import { fileURLToPath } from "url";
import { dirname } from "path";
import { runDay } from "../utils/runner.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Solves part 1 of the puzzle
 * @param {any} data - The parsed input data
 * @returns {number|string} The solution to part 1
 * Uses an O(n^2) approach to find the maximum 2-digit joltage from each bank
 */
function solvePart1(data) {
  let totalJoltage = 0;

  // Process each bank (line)
  for (const bank of data) {
    let maxJoltage = 0;

    // Try all possible pairs of positions (i, j) where i < j
    for (let i = 0; i < bank.length - 1; i++) {
      for (let j = i + 1; j < bank.length; j++) {
        // Form a 2-digit number from positions i and j
        const joltage = parseInt(bank[i] + bank[j]);

        // Keep track of the maximum
        if (joltage > maxJoltage) {
          maxJoltage = joltage;
        }
      }
    }

    // Add this bank's max to the total
    totalJoltage += maxJoltage;
  }

  return totalJoltage;
}

/**
 * Solves part 2 of the puzzle
 * @param {any} data - The parsed input data
 * @returns {number|string} The solution to part 2
 */
function solvePart2(data) {
  let totalJoltage = 0;
  const batteriesNeeded = 12;

  // Process each bank (line)
  for (const bank of data) {
    let result = "";
    let startPos = 0;

    // Build the 12-digit number greedily
    for (let digitsPicked = 0; digitsPicked < batteriesNeeded; digitsPicked++) {
      // Calculate how many batteries we still need after this one
      const remaining = batteriesNeeded - digitsPicked - 1;

      // Calculate the furthest position we can search up to
      // (we need to leave 'remaining' batteries after this position)
      const searchEnd = bank.length - remaining;

      // Find the maximum digit in the valid range
      let maxDigit = "0";
      let maxPos = startPos;

      for (let i = startPos; i < searchEnd; i++) {
        if (bank[i] > maxDigit) {
          maxDigit = bank[i];
          maxPos = i;
        }
      }

      // Add this digit to our result
      result += maxDigit;

      // Start searching after this position for the next digit
      startPos = maxPos + 1;
    }

    // Convert to number and add to total
    totalJoltage += parseInt(result);
  }

  return totalJoltage;
}

/**
 * Main execution function
 */
function main() {
  const input = readInput(__dirname);
  const data = parseInput(input);

  console.log("🎄 Advent of Code 2025 - Day 03 🎄");
  console.log("─".repeat(40));

  const part1Answer = solvePart1(data);
  console.log(`Part 1: ${part1Answer}`);

  const part2Answer = solvePart2(data);
  console.log(`Part 2: ${part2Answer}`);

  console.log("─".repeat(40));
}

// Run the solution
runDay(3, solvePart1, solvePart2, __dirname);
