export const part1 = (input: string) => {
  const grid = new Set();
  const instructions = parseInput(input);

  instructions.forEach((instruction) => {
    const [action, start, end] = instruction;

    switch (action) {
      case "on":
        sweep(start, end, (hash) => {
          grid.add(hash);
        });
        break;

      case "off":
        sweep(start, end, (hash) => {
          grid.delete(hash);
        });
        break;

      case "toggle":
        sweep(start, end, (hash) => {
          if (grid.has(hash)) grid.delete(hash);
          else grid.add(hash);
        });
        break;

      default:
        break;
    }
  });

  return grid.size;
};

export const part2 = (input: string) => {
  let brightness = 0;
  const grid: Map<string, number> = new Map();
  const instructions = parseInput(input);

  instructions.forEach((instruction) => {
    const [action, start, end] = instruction;

    switch (action) {
      case "on":
        sweep(start, end, (hash) => {
          const count = grid.get(hash) ?? 0;
          grid.set(hash, count + 1);
        });
        break;

      case "off":
        sweep(start, end, (hash) => {
          const count = grid.get(hash) ?? 0;
          grid.set(hash, Math.max(count - 1, 0));
        });
        break;

      case "toggle":
        sweep(start, end, (hash) => {
          const count = grid.get(hash) ?? 0;
          grid.set(hash, count + 2);
        });
        break;

      default:
        break;
    }
  });

  grid.forEach((light) => (brightness += light));

  return brightness;
};

type Coordinates = [number, number];
type Instructions = [string, Coordinates, Coordinates];

const parseInput = (input: string): Instructions[] => {
  return input.split("\n").map((line) => {
    const [rawEnd, _, rawStart, ...actions] = line.split(" ").reverse();
    const start: Coordinates = rawStart.split(",").map(Number) as Coordinates;
    const end: Coordinates = rawEnd.split(",").map(Number) as Coordinates;
    const action: string = actions[0];

    return [action, start, end];
  });
};

const getHash = (x: number, y: number) => `${x}:${y}`;

const sweep = (
  start: Coordinates,
  end: Coordinates,
  callback: (hash: string) => void,
) => {
  const [xStart, yStart] = start;
  const [xEnd, yEnd] = end;

  for (let x = xStart; x <= xEnd; x++) {
    for (let y = yStart; y <= yEnd; y++) {
      callback(getHash(x, y));
    }
  }
};
