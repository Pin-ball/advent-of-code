type Streak = number[];
type Streaks = Streak[];

const process = (input: string, loops: number): number => {
  // const regex = "/(.)/1*/";

  let numbers: Streak = input.split("").map(Number);

  // Loops x times over the input numbers
  for (let i = 0; i < loops; i++) {
    const newNumbers: Streak = [];
    let target: number = 0;
    let count: number = 0;

    // Process the numbers
    numbers.forEach((n) => {
      switch (target) {
        case 0:
          target = n;
          count = 1;
          break;

        case n:
          count++;
          break;

        default:
          newNumbers.push(count, target);
          target = n;
          count = 1;
          break;
      }
    });

    newNumbers.push(count, target);
    numbers = newNumbers;
  }

  return numbers.length;
};

export const part1 = (input: string) => {
  return process(input, 40);
};

export const part2 = (input: string) => {
  return process(input, 50);
};
