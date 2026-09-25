import { lines, sum } from "../../lib/index.ts";

const setupBeams = (beams: Record<string, number>, nb: number) => {
  for (let i = 0; i < nb; i++) beams[i] = 0;
};

export const part1 = (input: string) => {
  const dataset = lines(input);

  let splitsCount = 0;
  const splitPosRows: number[][] = [];
  let beams = [dataset.at(0)!.indexOf("S")];

  // Find splitters positions
  dataset.forEach((row) => {
    const rowSplitters: number[] = [];

    row.split("").forEach((pos, posIndex) => {
      if (pos === "^") rowSplitters.push(posIndex);
    });

    if (rowSplitters.length) splitPosRows.push(rowSplitters);
  });

  // Trace beam path
  splitPosRows.forEach((splitPosRow) => {
    const nextBeams: number[] = [];

    beams.forEach((beam) => {
      if (splitPosRow.includes(beam)) {
        splitsCount++;

        const [leftBeam, rightBeam] = [beam - 1, beam + 1];
        if (!nextBeams.includes(leftBeam)) nextBeams.push(leftBeam);
        if (!nextBeams.includes(rightBeam)) nextBeams.push(rightBeam);
      } else {
        if (!nextBeams.includes(beam)) nextBeams.push(beam);
      }
    });

    beams = nextBeams;
  });

  return splitsCount;
};

export const part2 = (input: string) => {
  const dataset = lines(input);

  // Setup beams trails
  const beams: Record<string, number> = {};
  const beamsCount = dataset.at(0)!.length;
  setupBeams(beams, beamsCount);

  const start = dataset.at(0)!.indexOf("S");
  beams[start] = 1;

  // Find splitters positions
  const splittersRows = dataset.reduce((acc, row) => {
    const rowSplitters: number[] = [];

    row.split("").forEach((pos, posIndex) => {
      if (pos === "^") rowSplitters.push(posIndex);
    });

    if (rowSplitters.length) acc.push(rowSplitters);
    return acc;
  }, [] as number[][]);

  // Follow beam path through splitters
  splittersRows.forEach((splittersRow) => {
    const newBeams: Record<string, number> = {};
    setupBeams(newBeams, beamsCount);

    // Add up beam path possibilities
    Object.entries(beams).forEach(([beamPos, beamNb]) => {
      if (!beamNb) return;
      const beamPosition = Number(beamPos);

      if (splittersRow.includes(beamPosition)) {
        const [leftBeam, rightBeam] = [beamPosition - 1, beamPosition + 1];

        newBeams[leftBeam] += beamNb;
        newBeams[rightBeam] += beamNb;
      } else {
        newBeams[beamPosition] += beamNb;
      }
    });

    // Merge new beam path possibilities
    Object.keys(beams).forEach((beamPos) => {
      beams[beamPos] = newBeams[beamPos];
    });
  });

  const possibilities = sum(Object.values(beams));
  return possibilities;
};
