import { readInput, parseInput } from "./inputReader.js";

export function runDay(dayNumber, solvePart1, solvePart2, dirname) {
  const input = readInput(dirname);
  const data = parseInput(input);

  console.log(
    `🎄 Advent of Code 2025 - Day ${dayNumber.toString().padStart(2, "0")} 🎄`
  );
  console.log("─".repeat(40));

  const part1Answer = solvePart1(data);
  console.log(`Part 1: ${part1Answer}`);

  const part2Answer = solvePart2(data);
  console.log(`Part 2: ${part2Answer}`);

  console.log("─".repeat(40));
}
