export const part1 = (input: string) => {
  // C'est un carré ?
  //x1 - x2 === y1 - y2
  //x1 - x2 / y1 - y2 === 1

  const mapping: { x: number; y: number }[] = [];

  input.split("\n").forEach((row, y) => {
    row.split("").forEach((cell, x) => {
      // const hash = hash(x, y);
      if (cell === "#") mapping.push({ x, y });
    });
  });
  console.log(mapping);

  const squares = [];

  type XLine = { x1: number; x2: number; y: number };
  type YLine = { y1: number; y2: number; x: number };

  const xLinesMapping: Record<number, XLine[]> = {};

  mapping.forEach((p1) => {
    const { x: x1, y: y1 } = p1;
    const p2 = mapping.find(({ x: x2, y: y2 }) => {
      return x1 < x2 && x1 !== x2 && y1 === y2;
    });

    if (p2) {
      const xLen = p2.x - p1.x;
      xLinesMapping[xLen] ??= [];
      xLinesMapping[xLen].push({ x1: p1.x, x2: p2.x, y: p1.y });
    }
  });

  console.log(xLinesMapping);

  const yLinesMapping: Record<number, YLine[]> = {};

  mapping.forEach((p1) => {
    const { x: x1, y: y1 } = p1;
    const p2 = mapping.find(({ x: x2, y: y2 }) => {
      return y1 < y2 && y1 !== y2 && x1 === x2;
    });

    if (p2) {
      const yLen = p2.y - p1.y;
      yLinesMapping[yLen] ??= [];
      yLinesMapping[yLen].push({ y1: p1.y, y2: p2.y, x: p1.x });
    }
  });

  console.log(yLinesMapping);

  // xLines.forEach((xLine) => {});

  return null;
};

export const part2 = (input: string) => {
  return null;
};

const hash = (x: number, y: number) => `${x}:${y}`;
