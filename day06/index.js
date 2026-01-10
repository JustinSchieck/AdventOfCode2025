import { fileURLToPath } from "url";
import { dirname } from "path";
import { runDay } from "../utils/runner.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Calculates the result of applying an operator to an array of numbers
 * @param {number[]} numbers - Array of numbers to process
 * @param {string} operator - Either '+' or '*'
 * @returns {number} The calculated result
 */
function calculateResult(numbers, operator) {
  if (!operator || numbers.length === 0) return 0;

  return numbers.reduce((result, num) =>
    operator === "+" ? result + num : result * num
  );
}

/**
 * Part 1: Read problems left-to-right, numbers read as complete values per row
 */
function solvePart1(data) {
  const numCols = Math.max(...data.map((row) => row.length));
  const problems = [];
  let problemStart = 0;

  // Identify problem boundaries by finding blank column separators
  for (let col = 0; col <= numCols; col++) {
    const isBlank =
      col === numCols || data.every((row) => !row[col] || row[col] === " ");

    if (isBlank && col > problemStart) {
      // Found end of a problem
      problems.push({ start: problemStart, end: col });
      problemStart = col + 1;
    } else if (isBlank) {
      // Skip consecutive blank columns
      problemStart = col + 1;
    }
  }

  let grandTotal = 0;

  // Process each problem
  for (const { start, end } of problems) {
    const numbers = [];
    let operator = null;

    // Read each row within the problem's column range
    for (let row = 0; row < data.length; row++) {
      const segment = data[row].substring(start, end).trim();

      if (segment === "+" || segment === "*") {
        operator = segment;
      } else if (segment && !isNaN(segment)) {
        // Extract complete number from this row
        numbers.push(parseInt(segment));
      }
    }

    grandTotal += calculateResult(numbers, operator);
  }

  return grandTotal;
}

/**
 * Part 2: Read problems right-to-left, numbers formed by reading columns top-to-bottom
 * Each column represents one digit position, most significant digit at top
 */
function solvePart2(data) {
  const numCols = Math.max(...data.map((row) => row.length));
  const problems = [];
  let problemStart = 0;

  // Find problem boundaries (same as Part 1)
  for (let col = 0; col <= numCols; col++) {
    const isBlank =
      col === numCols || data.every((row) => !row[col] || row[col] === " ");

    if (isBlank && col > problemStart) {
      problems.push({ start: problemStart, end: col });
      problemStart = col + 1;
    } else if (isBlank) {
      problemStart = col + 1;
    }
  }

  let grandTotal = 0;

  // Process each problem
  for (const { start, end } of problems) {
    const numbers = [];
    let operator = null;

    // Read columns from right to left (cephalopod math)
    for (let col = end - 1; col >= start; col--) {
      let currentNum = "";

      // Read column from top to bottom to form a number
      for (let row = 0; row < data.length; row++) {
        const char = data[row][col];

        if (char && char >= "0" && char <= "9") {
          // Build number digit by digit (top = most significant)
          currentNum += char;
        } else if (char === "+" || char === "*") {
          operator = char;
        }
      }

      if (currentNum) {
        numbers.push(parseInt(currentNum));
      }
    }

    grandTotal += calculateResult(numbers, operator);
  }

  return grandTotal;
}

runDay(6, solvePart1, solvePart2, __dirname);
