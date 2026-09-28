import { lines } from "../../lib/index.ts";

export const part1 = (input: string) => {
  const results: string[] = [];
  const ranges = lines(input, ",").map((range) => lines(range, "-"));

  ranges.forEach((range) => {
    const start = Number(range.at(0));
    const end = Number(range.at(1));

    for (let rangeNumber = start; rangeNumber <= end; rangeNumber++) {
      const rangeStr = rangeNumber.toString();

      for (let len = 1; len <= Math.ceil(rangeStr.length / 2); len++) {
        const canMatch = rangeStr.length % len === 0;
        if (!canMatch) continue;

        const subStr = rangeStr.slice(0, len);
        const pattern = subStr.repeat(2);

        if (pattern === rangeStr) results.push(pattern);
      }
    }
  });

  return results.reduce((acc, res) => (acc += Number(res)), 0);
};

export const part2 = (input: string) => {
  const results: string[] = [];
  const ranges = lines(input, ",").map((range) => lines(range, "-"));

  ranges.forEach((range) => {
    const rangeResults: string[] = [];
    const start = Number(range.at(0));
    const end = Number(range.at(1));

    for (let rangeNumber = start; rangeNumber <= end; rangeNumber++) {
      const rangeStr = rangeNumber.toString();

      for (let len = 1; len <= Math.ceil(rangeStr.length / 2); len++) {
        const canMatch = rangeStr.length % len === 0;
        if (!canMatch) continue;

        const subStr = rangeStr.slice(0, len);
        const rep = rangeStr.length / len;
        if (rep < 2) continue;

        const pattern = subStr.repeat(rep);

        if (pattern === rangeStr && !rangeResults.includes(pattern)) {
          rangeResults.push(pattern);
        }
      }
    }
    results.push(...rangeResults);
  });

  return results.reduce((acc, res) => (acc += Number(res)), 0);
};
