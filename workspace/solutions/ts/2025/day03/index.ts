import { lines, sum } from "../../lib/index.ts";

export const part1 = (input: string) => {
  const results: number[] = [];
  const array = lines(input);

  array.forEach((str) => {
    const ten = str
      .slice(0, str.length - 1)
      .split("")
      .toSorted()
      .at(-1);

    const tenIndex = str.split("").findIndex((e) => e === ten);

    const unit = str
      .slice(tenIndex + 1, str.length)
      .split("")
      .toSorted()
      .at(-1);

    const value = Number(ten! + unit!);
    results.push(value);
  });

  const count = sum(results);
  return count;
};

export const part2 = (input: string) => {
  let total = 0;
  const array = lines(input);

  array.forEach((str) => {
    let result = 0;
    let startIndex = 0;

    for (let i = 11; i >= 0; i--) {
      const available = str
        .slice(startIndex, !i ? str.length : -i)
        .split("")
        .map(Number);

      const max = Math.max(...available);
      const maxIndex = available.findIndex((x) => x === max);
      startIndex += maxIndex + 1;

      result = result * 10 + max;
    }

    total += result;
  });

  return total;
};
