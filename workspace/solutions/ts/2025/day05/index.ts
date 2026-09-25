import { lines } from "../../lib/index.ts";

export const part1 = (input: string) => {
  const [rawRanges, rawValues] = lines(input, "\n\n").map((block) => lines(block));

  let result = 0;
  const ranges = rawRanges
    .map((range) => range.split("-").map(Number))
    .toSorted((a, b) => a.at(0)! - b.at(0)!);
  const values = rawValues.map(Number).toSorted((a, b) => a - b);

  values.forEach((value) => {
    for (const [start, end] of ranges) {
      if (value >= start && value <= end) {
        result++;
        return;
      }
    }
  });

  return result;
};

export const part2 = (input: string) => {
  const [rawRanges, _] = lines(input, "\n\n").map((block) => lines(block));

  let result = 0;
  let prevEnd = -1;

  const ranges = rawRanges
    .map((range) => range.split("-").map(Number))
    .toSorted((a, b) => a.at(0)! - b.at(0)!);

  for (const [start, end] of ranges) {
    const maxStart = Math.max(start, prevEnd);
    const diff = end - maxStart + 1;
    if (diff <= 0) continue;

    const add = diff;
    result += add;
    prevEnd = end + 1;
  }

  return result;
};
