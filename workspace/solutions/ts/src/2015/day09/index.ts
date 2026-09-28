interface Path {
  to: string;
  distance: number;
}

interface Paths {
  [key: string]: Path;
}

export const part1 = (input: string) => {
  // if (input.length > 500) return null;

  const paths = input
    .split("\n")
    .map((line) => {
      const [from, _, to, __, distance] = line.split(" ");
      return { from, to, distance: Number(distance) };
    })
    .sort((a, b) => b.distance - a.distance);

  const longer = paths[0];
  const allPaths: Map<string, Path[]> = new Map();

  paths.forEach((path) => {
    const from = allPaths.get(path.from) ?? [];
    const to = allPaths.get(path.to) ?? [];

    const newFromPath = [...from, { to: path.to, distance: path.distance }];
    const newToPath = [...to, { to: path.from, distance: path.distance }];

    allPaths.set(path.from, newFromPath);
    allPaths.set(path.to, newToPath);
  });

  allPaths.forEach((values, key) => {
    allPaths.set(
      key,
      values.sort((a, b) => a.distance - b.distance),
    );
  });

  console.log("longer", longer);
  console.log("paths", paths);
  console.log("allPaths", allPaths);

  let guard = 0;
  let distance = 0;
  let position = longer.from;

  while (position !== longer.to && guard < 10) {
    const [p, ...rest] = allPaths.get(position) as Path[];
    allPaths.set(position, rest);

    console.log(position, ">>", p.to);

    distance += p.distance;
    position = p.to;

    guard++;
  }

  // console.log(position, ">>", longer.from);
  console.log(distance);

  return distance;
};

export const part2 = (input: string) => {
  return null;
};
