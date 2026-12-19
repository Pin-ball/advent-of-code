export const part1 = (input: string) => {
  return walk(input);
};

export const part2 = (input: string) => {
  const loop = "roygbv";

  const mapping = loop.split("").map((position, index) => ({
    position,
    weight: position === loop[0] ? loop.length : index,
  }));

  const actions = input
    .split("")
    .sort(
      (a, b) =>
        (mapping.find((m) => m.position === b)?.weight ?? 0) -
        (mapping.find((m) => m.position === a)?.weight ?? 0),
    )
    .join("");

  return walk(actions);
};

const walk = (input: string): number => {
  const actions = input.split("");
  const loop = "roygbv";
  const maxMoves = loop.length;

  let path = loop;
  let move = 0;

  actions.forEach((action) => {
    let index = path.split("").indexOf(action);

    if (index === -1) {
      path += loop;
      index = path.split("").indexOf(action);
      path = path.slice(index);
    } else if (index === 0) {
      path += loop;
      index = maxMoves;
    } else if (index > 0) {
      path = path.slice(index);
    }

    move += index;
  });

  console.log(move);

  return move;
};
