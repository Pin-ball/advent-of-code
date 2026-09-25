import { lines, sum } from "../../lib/index.ts";

export const part1 = (input: string) => {
  const dataset = lines(input).map((row) => lines(row.trim(), /\s+/));

  let total = 0;
  const values = dataset.slice(0, -1);
  const operations = dataset.at(-1)!;

  operations.forEach((op, opIndex) => {
    const opValues: number[] = [];

    for (let r = 0; r < values.length; r++) {
      opValues.push(Number(values[r][opIndex]));
    }

    let result = 0;
    if (op === "+") result = sum(opValues);
    if (op === "*") result = opValues.reduce((acc, v) => acc * v, 1);

    total += result;
  });

  return total;
};

export const part2 = (input: string) => {
  const dataset = lines(input);

  const rowValues = dataset.slice(0, -1);
  const rowOperations = dataset.at(-1)!;

  const columnCount = Math.max(...dataset.map((row) => row.length));
  const rowCount = rowValues.length;

  const batches: { op: string | null; values: number[] }[] = [];
  const batch: { op: string | null; values: number[] } = { op: null, values: [] };

  for (let column = 0; column < columnCount; column++) {
    const columnOp = rowOperations[column];
    if ((columnOp ?? "").trim()) batch.op = columnOp;

    let columnValue = "";
    for (let row = 0; row < rowCount; row++) {
      const car = (rowValues[row][column] ?? "").trim();
      columnValue = columnValue.concat(car);
    }

    if (columnValue) {
      batch.values.push(Number(columnValue));
    }

    if (!columnValue || column === columnCount - 1) {
      batches.push({ op: batch.op, values: batch.values });
      batch.op = null;
      batch.values = [];
    }
  }

  let result = 0;
  batches.forEach(({ op, values }) => {
    if (op === "+") result += sum(values);
    if (op === "*") result += values.reduce((acc, v) => acc * v, 1);
  });

  return result;
};
