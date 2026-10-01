interface CompletePath {
  from: string;
  to: string;
  distance: number;
}

type Path = Omit<CompletePath, "from">;

interface Attempt {
  route: string[];
  distance: number;
}

const parse = (input: string): CompletePath[] => {
  return input
    .split("\n")
    .map((line) => {
      const [from, _, to, __, distance] = line.split(" ");
      return { from, to, distance: Number(distance) };
    })
    .sort((a, b) => b.distance - a.distance);
};

const getAllOrderedRoutes = (paths: CompletePath[]) => {
  const allPaths: Map<string, Path[]> = new Map();

  paths.forEach((path) => {
    const from = allPaths.get(path.from) ?? [];
    const to = allPaths.get(path.to) ?? [];

    const newFromPath = [...from, { to: path.to, distance: path.distance }];
    const newToPath = [...to, { to: path.from, distance: path.distance }];

    allPaths.set(path.from, newFromPath);
    allPaths.set(path.to, newToPath);
  });

  // Build all routes
  let attempts: Attempt[] = [];

  allPaths.forEach((_, locPos) => {
    attempts.push({ route: [locPos], distance: 0 });
  });

  for (let i = 1; i < allPaths.size; i++) {
    const newAttempts: Attempt[] = [];

    attempts.forEach(({ route, distance }) => {
      const currentLocation = route.at(-1) ?? "";
      const nextLocations = allPaths.get(currentLocation) ?? [];

      nextLocations.forEach((nextLocation) => {
        if (route.includes(nextLocation.to)) return;

        newAttempts.push({
          route: [...route, nextLocation.to],
          distance: distance + nextLocation.distance,
        });
      });

      attempts = newAttempts;
    });
  }

  return attempts.sort((a, b) => a.distance - b.distance);
};

export const part1 = (input: string) => {
  const paths = parse(input);
  const orderedRoutes = getAllOrderedRoutes(paths);
  return orderedRoutes.at(0)?.distance;
};

export const part2 = (input: string) => {
  const paths = parse(input);
  const orderedRoutes = getAllOrderedRoutes(paths);
  return orderedRoutes.at(-1)?.distance;
};
