import { ints, sum } from "../../lib/index.ts";

const ascending = (a: number, b: number) => a - b;

const columns = (input: string): [number[], number[]] => {
  const values = ints(input);
  return [values.filter((_, i) => i % 2 === 0), values.filter((_, i) => i % 2 === 1)];
};

export const part1 = (input: string) => {
  const [left, right] = columns(input);
  left.sort(ascending);
  right.sort(ascending);
  return sum(left.map((value, i) => Math.abs(value - right[i])));
};

export const part2 = (input: string) => {
  const [left, right] = columns(input);

  const counts = new Map<number, number>();
  for (const value of right) counts.set(value, (counts.get(value) ?? 0) + 1);

  return sum(left.map((value) => value * (counts.get(value) ?? 0)));
};
