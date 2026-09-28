export const part1 = (input: string) => {
  const lines = input.split("\n").map((str) => str.trim());

  const baseCount = lines.reduce((acc, line) => acc + line.length, 0);
  const parsedCount = lines.reduce((acc, line) => {
    let cleanLine = line;
    cleanLine = cleanLine.slice(1, -1);
    cleanLine = cleanLine.replaceAll('\\"', "·");
    cleanLine = cleanLine.replaceAll("\\\\", "·");
    cleanLine = cleanLine.replace(/\\x(..)|./g, (m, p1) =>
      p1 ? String.fromCharCode(parseInt(p1, 16)) : m,
    );

    return acc + cleanLine.length;
  }, 0);

  return baseCount - parsedCount;
};

export const part2 = (input: string) => {
  const lines = input.split("\n").map((str) => str.trim());

  const baseCount = lines.reduce((acc, line) => acc + line.length, 0);
  const parsedCount = lines.reduce((acc, line) => {
    let cleanLine = line;
    cleanLine = `·${cleanLine}·`;
    cleanLine = cleanLine.replaceAll('"', "··");
    cleanLine = cleanLine.replaceAll("\\", "··");
    cleanLine = cleanLine.replace(/\\x(..)|./g, (m, p1) =>
      p1 ? "···········" : m,
    );

    console.log(line, ">>", cleanLine);

    return acc + cleanLine.length;
  }, 0);

  return parsedCount - baseCount;
};
