const { createHash } = await import("node:crypto");

export const part1 = (input: string) => {
  return null;
  return research(input, "00000");
};

export const part2 = (input: string) => {
  return research(input, "000000");
  return null;
};

const research = (input: string, search: string) => {
  const hash = createHash("md5");
  let i = 0;

  hash.update(input);

  while (i < 1_000_000_000) {
    const attempt = hash.copy();
    attempt.update(String(++i));

    if (attempt.copy().digest("hex").slice(0, 5) === search) break;
  }

  return i;
};
