import { lines } from "../../lib/index.ts";

export const part1 = (input: string) => {
  const dataset = lines(input);

  let pos = 50;
  let count = 0;

  dataset.forEach((str) => {
    const op = str.startsWith("R") ? 1 : -1;
    const move = Number(str.slice(1));

    let rot = pos + ((move * op) % 100);

    if (rot >= 100) rot -= 100;
    if (rot <= 0) rot += 100;
    if (rot === 100) rot = 0;

    pos = rot;

    if (pos === 0) count++;
  });

  return count;
};

export const part2 = (input: string) => {
  let count = 0;
  let pos = 50;

  const dataset = lines(input);

  dataset.forEach((str) => {
    const op = str.startsWith("R") ? 1 : -1;
    const move = Number(str.slice(1));

    for (let i = 0; i < move; i++) {
      pos += op;
      if (pos === 100) pos = 0;
      if (pos === -1) pos = 99;

      if (pos === 0) count++;
    }
  });

  return count;
};
