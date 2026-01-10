import { readFileSync } from "fs";
import { join } from "path";

/**
 * Reads the input file for a specific day's puzzle
 * @param {string} dayPath - The directory path for the day (use import.meta.url)
 * @returns {string} The raw input data
 */
export function readInput(dayPath) {
  const inputPath = join(dayPath, "input.txt");
  return readFileSync(inputPath, "utf-8").trim();
}

/**
 * Parses the input data into lines
 * @param {string} input - The raw input data
 * @returns {string[]} Array of lines from the input
 */
export function parseInput(input) {
  return input.split(/\r?\n/);
}
