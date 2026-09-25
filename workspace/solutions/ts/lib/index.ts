/**
 * Split on newlines, or on whatever you pass instead. Call it explicitly inside
 * a callback: `.map(lines)` would hand map's index in as the separator.
 */
export const lines = (text: string, on: string | RegExp = "\n"): string[] => text.split(on);

/** Every integer in the text, negatives included. */
export const ints = (text: string): number[] =>
  (text.match(/-?\d+/g) ?? []).map(Number);

/** Rows of characters, indexed grid[y][x]. */
export const grid = (text: string): string[][] => lines(text).map((row) => [...row]);

export const sum = (values: number[]): number => values.reduce((a, b) => a + b, 0);
