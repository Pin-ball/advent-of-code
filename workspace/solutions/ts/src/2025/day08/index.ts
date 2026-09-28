import { lines } from "../../lib/index.ts";
import { getCoordinates, getDistance } from "./geometry.ts";

type Pair = { distance: number; boxes: string[] };
type Link = { index: number; box: string };

export const part1 = (input: string) => {
  const boxes = lines(input);

  // The statement asks for ten connections on the example and a thousand on the
  // real input, so the count follows the size instead of being hardcoded.
  const maxWires = boxes.length < 100 ? 10 : 1000;

  const distances: Pair[] = [];

  // Compute the distance for every unique pair of boxes
  boxes.forEach((box, boxIndex) => {
    for (const targetBox of boxes.slice(boxIndex + 1)) {
      distances.push({
        distance: getDistance(box, targetBox),
        boxes: [box, targetBox],
      });
    }
  });

  distances.sort((a, b) => a.distance - b.distance);

  const connections: string[][] = [[]];

  for (let loop = 0; loop < maxWires; loop++) {
    const { boxes } = distances.at(loop)!;
    const [box1, box2] = boxes;

    // Check boxes with existing connections
    let alreadyConnected = false;
    const linkConnections: Link[] = [];

    connections.forEach((connection, connectionIndex) => {
      const hasBox1 = connection.includes(box1);
      const hasBox2 = connection.includes(box2);

      if (hasBox1 && hasBox2) {
        alreadyConnected = true;
      }

      if (hasBox1 && !hasBox2) {
        linkConnections.push({ index: connectionIndex, box: box2 });
      }

      if (hasBox2 && !hasBox1) {
        linkConnections.push({ index: connectionIndex, box: box1 });
      }
    });

    if (alreadyConnected) {
      continue;
    }

    const linkConnectionsCount = linkConnections.length;

    switch (linkConnectionsCount) {
      case 0: {
        connections.push(boxes);
        break;
      }
      case 1: {
        const linkCon = linkConnections.at(0)!;
        connections.at(linkCon.index)!.push(linkCon.box);
        break;
      }
      case 2: {
        const [linkCon1, linkCon2] = linkConnections;
        const matchCon2 = connections.at(linkCon2.index)!;
        connections[linkCon1.index].push(...matchCon2);
        connections.splice(linkCon2.index, 1);
        break;
      }

      default:
        break;
    }
  }

  return connections
    .sort((a, b) => b.length - a.length)
    .splice(0, 3)
    .reduce((acc, con) => acc * con.length, 1);
};

export const part2 = (input: string) => {
  const boxes = lines(input);

  const distances: Pair[] = [];

  // Compute the distance for every unique pair of boxes
  boxes.forEach((box, boxIndex) => {
    for (const targetBox of boxes.slice(boxIndex + 1)) {
      distances.push({
        distance: getDistance(box, targetBox),
        boxes: [box, targetBox],
      });
    }
  });

  distances.sort((a, b) => a.distance - b.distance);

  const connections: string[][] = [[]];
  let lastConnection: string[] | null = null;

  // Try to connect each unique pair
  for (const { boxes } of distances) {
    const [box1, box2] = boxes;

    let alreadyConnected = false;
    const linkConnections: Link[] = [];

    // Seek for existing connections
    connections.forEach((connection, connectionIndex) => {
      const hasBox1 = connection.includes(box1);
      const hasBox2 = connection.includes(box2);

      if (hasBox1 && hasBox2) {
        alreadyConnected = true;
      }

      if (hasBox1 && !hasBox2) {
        linkConnections.push({ index: connectionIndex, box: box2 });
      }

      if (hasBox2 && !hasBox1) {
        linkConnections.push({ index: connectionIndex, box: box1 });
      }
    });

    if (alreadyConnected) continue;

    // Connect boxes according to found connections
    switch (linkConnections.length) {
      case 0: {
        connections.push(boxes);
        lastConnection = boxes;
        break;
      }
      case 1: {
        const linkCon = linkConnections.at(0)!;
        connections.at(linkCon.index)!.push(linkCon.box);
        lastConnection = boxes;
        break;
      }
      case 2: {
        const [linkCon1, linkCon2] = linkConnections;
        const matchCon2 = connections.at(linkCon2.index)!;

        connections[linkCon1.index].push(...matchCon2);
        connections.splice(linkCon2.index, 1);
        lastConnection = boxes;
        break;
      }
      default:
        break;
    }
  }

  const [x1] = getCoordinates(lastConnection!.at(0)!);
  const [x2] = getCoordinates(lastConnection!.at(1)!);

  return x1 * x2;
};
