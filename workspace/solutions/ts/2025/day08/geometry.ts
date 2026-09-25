export const getCoordinates = (box: string): number[] => {
  return box.split(",").map(Number);
};

export const getDistance = (box1: string, box2: string) => {
  const [x1, y1, z1] = getCoordinates(box1);
  const [x2, y2, z2] = getCoordinates(box2);
  const [dx, dy, dz] = [x2 - x1, y2 - y1, z2 - z1];

return Math.sqrt(Math.pow(dx, 2) + Math.pow(dy, 2) + Math.pow(dz, 2));
};
