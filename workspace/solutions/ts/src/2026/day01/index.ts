export const part1 = (input: string) => {
  const uniques = getOrderedUniques(input);
  const topUniques = uniques.toSorted((a, b) => b[1] - a[1]).slice(0, 3);
  return topUniques.reduce((acc, [key, _]) => acc * Number(key), 1);
};

export const part2 = (input: string) => {
  const uniques = getOrderedUniques(input);
  const topUniques = uniques.toSorted((a, b) => b[1] - a[1]).slice(-3);
  return topUniques.reduce((acc, [key, _]) => acc * Number(key), 1);
};

const getOrderedUniques = (input: string) => {
  const lines = input.split("\n");

  const uniques: [string, number][] = [];
  new Set<string>(lines).forEach((u: string) => {
    const count = lines.filter((line) => line === u).length;
    uniques.push([u, count]);
  });

  return uniques.toSorted((a, b) => b[1] - a[1]);
};
