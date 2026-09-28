export const part1 = (input: string) => {
  const volumes = input.split("\n");
  let result = 0;

  volumes.forEach((volume) => {
    const [l, w, h] = volume.split("x").map(Number);
    const sideAreas = [l * w, w * h, h * l].sort((a, b) => a - b);
    const minSideArea = sideAreas[0];

    result += minSideArea + sideAreas.reduce((acc, area) => acc + area * 2, 0);
  });

  return result;
};

export const part2 = (input: string) => {
  const volumes = input.split("\n");
  let result = 0;

  volumes.forEach((volume) => {
    const sides = volume
      .split("x")
      .map(Number)
      .sort((a, b) => a - b);

    const ribbon = sides.slice(0, 2).reduce((acc, side) => acc + side * 2, 0);
    const bow = sides.reduce((acc, side) => acc * side);

    result += ribbon + bow;
  });

  return result;
};
