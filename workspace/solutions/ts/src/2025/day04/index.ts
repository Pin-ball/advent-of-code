import { grid } from "../../lib/index.ts";

export const part1 = (input: string) => {
  const dataset = grid(input);

  let available = 0;
  const maxNeighbours = 4;
  const neighbours = [
    [-1, -1],
    [0, -1],
    [1, -1],
    [-1, 0],
    // [0, 0],
    [1, 0],
    [-1, 1],
    [0, 1],
    [1, 1],
  ];

  const ySize = dataset.length;

  dataset.forEach((yCells, yIndex) => {
    const xSize = yCells.length;

    yCells.forEach((xCell, xIndex) => {
      if (xCell !== "@") return;

      let neighbourCount = 0;

      neighbours.forEach(([xShift, yShift]) => {
        const [xCheck, yCheck] = [xIndex + xShift, yIndex + yShift];
        if (xCheck < 0 || xCheck >= xSize || yCheck < 0 || yCheck >= ySize)
          return;

        const neighbourCell = dataset[yCheck][xCheck];
        if (neighbourCell === "@") neighbourCount++;
      });

      if (neighbourCount < maxNeighbours) available++;
    });
  });

  return available;
};

export const part2 = (input: string) => {
  const dataset = grid(input);

  let available = 0;
  let iteration = 0;
  const maxNeighbours = 4;
  const neighbours = [
    [-1, -1],
    [0, -1],
    [1, -1],
    [-1, 0],
    // [0, 0],
    [1, 0],
    [-1, 1],
    [0, 1],
    [1, 1],
  ];

  const ySize = dataset.length;

  do {
    iteration++;
    let availableCells: [number, number][] = [];

    dataset.forEach((yCells, yIndex) => {
      const xSize = yCells.length;

      yCells.forEach((xCell, xIndex) => {
        if (xCell !== "@") return;

        let neighbourCount = 0;

        neighbours.forEach(([xShift, yShift]) => {
          const [xCheck, yCheck] = [xIndex + xShift, yIndex + yShift];
          if (xCheck < 0 || xCheck >= xSize || yCheck < 0 || yCheck >= ySize)
            return;

          const neighbourCell = dataset[yCheck][xCheck];
          if (neighbourCell === "@") neighbourCount++;
        });

        if (neighbourCount >= maxNeighbours) return;

        available++;
        availableCells.push([xIndex, yIndex]);
      });
    });

    if (availableCells.length === 0) break;

    availableCells.forEach(([xAvailable, yAvailable]) => {
      dataset[yAvailable][xAvailable] = ".";
    });
  } while (true);

  return available;
};
