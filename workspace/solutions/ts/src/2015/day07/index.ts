interface Connection {
  inputs: string[];
  operation: string;
  output: string;
}

interface Connections {
  [key: string]: Connection;
}

interface States {
  [key: string]: number;
}

export const part1 = (input: string) => {
  const cons: string[] = input.split("\n");

  const target = "a";

  // Connections lookup table
  const lookupConnections: Connections = {};
  cons.forEach((con: string) => {
    const [rawIn, rawOut]: string[] = con.split(" -> ");
    const connection: Connection = {
      inputs: [],
      operation: "IS",
      output: rawOut,
    };

    const raw = rawIn.split(" ");
    if (raw.length === 1) {
      connection.inputs = [raw[0]];
    }
    if (raw.length === 2) {
      connection.operation = raw[0];
      connection.inputs = [raw[1]];
    }
    if (raw.length === 3) {
      connection.operation = raw[1];
      connection.inputs = [raw[0], raw[2]];
    }

    lookupConnections[rawOut] = connection;
  });

  // Connections array path
  let targets: Set<string> = new Set([target]);
  const reversedConnections: Connection[] = [];

  while (targets.size > 0) {
    const nextTargets: Set<string> = new Set();

    targets.forEach((target) => {
      const lookupConnection = lookupConnections[target];
      if (!lookupConnection) return;

      const validTargets = lookupConnection.inputs.filter((i) =>
        isNaN(Number(i)),
      );
      validTargets.forEach((t) => nextTargets.add(t));
      reversedConnections.push(lookupConnection);
    });

    targets = nextTargets;
  }

  const orderedConnections = reversedConnections.toReversed();

  // Connections state resolution
  const states: States = {};
  orderedConnections.forEach(({ inputs, operation, output }) => {
    const input_1 = isNaN(Number(inputs[0]))
      ? states[inputs[0]]
      : Number(inputs[0]);
    const input_2 = isNaN(Number(inputs[1]))
      ? states[inputs[1]]
      : Number(inputs[1]);

    switch (operation) {
      case "IS":
        states[output] = input_1;
        break;

      case "NOT":
        states[output] = uint16(~input_1);
        break;

      case "OR":
        states[output] = uint16(input_1 | input_2);
        break;

      case "AND":
        states[output] = uint16(input_1 & input_2);
        break;

      case "LSHIFT":
        states[output] = uint16(input_1 << input_2);
        break;

      case "RSHIFT":
        states[output] = uint16(input_1 >> input_2);
        break;

      default:
        break;
    }
  });

  return states[target];
};

export const part2 = (input: string) => {
  const a = part1(input);
  const newInput = input.replace(/^\d+ -> b$/m, `${a} -> b`);
  return part1(newInput);
};

function uint16(n: number) {
  return n & 0xffff;
}
