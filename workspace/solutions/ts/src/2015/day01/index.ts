export const part1 = (input: string) => {
  console.log(input);
  const moves = input.split("");
  const up = moves.filter((m) => m === "(").length;
  const down = moves.filter((m) => m === ")").length;
  const floor = up - down;

  return floor;
};

export const part2 = (input: string) => {
  let position = 0;
  const moves = input.split("");

  for (let i = 0; i < moves.length; i++) {
    const move = moves[i];
    if (move === "(") position++;
    else position--;

    if (position === -1) return i + 1;
  }

  return null;
};
