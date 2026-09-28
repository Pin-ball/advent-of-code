export const part1 = (input: string) => {
  const directions = input.split("");

  let houses = new Set();
  let position = [0, 0];
  houses.add(`${position[0]}:${position[1]}`);

  directions.forEach((direction) => {
    let move = [0, 0];

    switch (direction) {
      case "^":
        move = [0, 1];
        break;

      case ">":
        move = [1, 0];
        break;

      case "v":
        move = [0, -1];
        break;

      case "<":
        move = [-1, 0];
        break;

      default:
        break;
    }

    position = [position[0] + move[0], position[1] + move[1]];
    houses.add(`${position[0]}:${position[1]}`);
  });

  return houses.size;
};

export const part2 = (input: string) => {
  const directions = input.split("");

  let houses = new Set();
  let santa = [0, 0];
  let robot = [0, 0];

  houses.add(`${santa[0]}:${santa[1]}`);
  houses.add(`${robot[0]}:${robot[1]}`);

  for (let i = 0; i < directions.length; i++) {
    const direction = directions[i];
    let move = [0, 0];

    switch (direction) {
      case "^":
        move = [0, 1];
        break;

      case ">":
        move = [1, 0];
        break;

      case "v":
        move = [0, -1];
        break;

      case "<":
        move = [-1, 0];
        break;

      default:
        break;
    }

    if (i % 2) {
      robot = [robot[0] + move[0], robot[1] + move[1]];
      houses.add(`${robot[0]}:${robot[1]}`);
    } else {
      santa = [santa[0] + move[0], santa[1] + move[1]];
      houses.add(`${santa[0]}:${santa[1]}`);
    }
  }

  return houses.size;
};
