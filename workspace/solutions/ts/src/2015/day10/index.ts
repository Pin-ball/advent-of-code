type Streak = number[];
type Streaks = Streak[];

const process = (input: string, loops: number): number => {
  // const regex = "/(.)/1*/";

  let numbers: Streak = input.split("").map(Number);

  // Loops x times over the input numbers
  for (let i = 0; i < loops; i++) {
    const streaks: Streaks = [];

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
          streaks.push(Array(count).fill(target));
          target = n;
          count = 1;
          break;
      }
    });

    streaks.push(Array(count).fill(target));

    const newNumbers = streaks.reduce<Streak>((acc, steak) => {
      acc.push(steak.length, steak[0]);
      return acc;
    }, []);

    numbers = newNumbers;
  }

  console.log(numbers);

  return numbers.length;
};

export const part1 = (input: string) => {
  return process(input, 40);
};

export const part2 = (input: string) => {
  return process(input, 50);
};
