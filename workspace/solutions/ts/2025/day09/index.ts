type Rect = { area: number; points: number[][] };

const getArea = (p1: string, p2: string) => {
  const [x1, y1] = p1.split(",");
  const [x2, y2] = p2.split(",");

return (Math.abs(Number(x1) - Number(x2)) + 1) * (Math.abs(Number(y1) - Number(y2)) + 1);
};

const getCoordinates = (point: string): number[] => {
  return point.split(",").map(Number);
};

const getPointsArea = (p1: string, p2: string) => {
  const [x1, y1] = getCoordinates(p1);
  const [x2, y2] = getCoordinates(p2);

return {
    p1: [x1, y1],
    p2: [x2, y2],
    area: (Math.abs(x1 - x2) + 1) * (Math.abs(y1 - y2) + 1),
  };
};

const getRectSides = (rect: Rect) => {
  const [[x_Point1, y_Point1], [x_Point2, y_Point2]] = rect.points;

const rectLimits = {
    top: Math.min(y_Point1, y_Point2) + 0.1,
    bottom: Math.max(y_Point1, y_Point2) - 0.1,
    right: Math.max(x_Point1, x_Point2) - 0.1,
    left: Math.min(x_Point1, x_Point2) + 0.1,
  };

const rectSides = {
    top: [
      [rectLimits.left, rectLimits.top],
      [rectLimits.right, rectLimits.top],
    ],
    bottom: [
      [rectLimits.left, rectLimits.bottom],
      [rectLimits.right, rectLimits.bottom],
    ],
    right: [
      [rectLimits.right, rectLimits.top],
      [rectLimits.right, rectLimits.bottom],
    ],
    left: [
      [rectLimits.left, rectLimits.top],
      [rectLimits.left, rectLimits.bottom],
    ],
  };

return rectSides;
};

export const part1 = (input: string) => {
  const points = input.split("\n");

  let maxArea = 0;

  points.forEach((point, pointIndex) => {
    const targetPoints = points.slice(pointIndex + 1, -1);

    targetPoints.forEach((targetPoint) => {
      const area = getArea(point, targetPoint);
      if (area > maxArea) maxArea = area;
    });
  });

  return maxArea;
};

export const part2 = (input: string) => {
  const allPoints = input.split("\n");

  // Find and sort rectangles
  const rectangles: Rect[] = [];
  allPoints.forEach((point, pointIndex) => {
    const targetPoints = allPoints.slice(pointIndex + 2, -2);

    targetPoints.forEach((targetPoint) => {
      const { area, p1, p2 } = getPointsArea(point, targetPoint);
      rectangles.push({ area, points: [p1, p2] });
    });
  });

  rectangles.sort((a, b) => b.area - a.area);

  // Find polygon lines
  const lines: number[][][] = [];
  for (let i = 0; i < allPoints.length; i++) {
    const pos1 = getCoordinates(allPoints.at(i)!);
    const pos2 = getCoordinates(
      allPoints.at(i < allPoints.length - 1 ? i + 1 : 0)!
    );

    lines.push([pos1, pos2]);
  }

  // Check if rect borders cross a polygon line

  for (const rect of rectangles) {
    let isValid = true;

    const rectSides = getRectSides(rect);

    // Check if none of the points is inside the rect
    for (const line of lines) {
      const [[line_x1, line_y1], [line_x2, line_y2]] = line;

      // Vertical line
      if (line_x1 === line_x2) {
        const line_x = line_x1;

        // Check rect horizontal sides
        for (const [[rect_x1, rect_y], [rect_x2, _]] of [
          rectSides.bottom,
          rectSides.top,
        ]) {
          if (
            ((rect_x1 < line_x && rect_x2 > line_x) ||
              (rect_x2 < line_x && rect_x1 > line_x)) &&
            ((line_y1 < rect_y && line_y2 > rect_y) ||
              (line_y2 < rect_y && line_y1 > rect_y))
          )
            isValid = false;
        }
      }

      // Horizontal line
      if (line_y1 === line_y2) {
        const line_y = line_y1;

        // Check rect vertical sides
        for (const [[rect_x, rect_y1], [_, rect_y2]] of [
          rectSides.left,
          rectSides.right,
        ]) {
          if (
            ((line_x1 < rect_x && line_x2 > rect_x) ||
              (line_x2 < rect_x && line_x1 > rect_x)) &&
            ((rect_y1 < line_y && rect_y2 > line_y) ||
              (rect_y2 < line_y && rect_y1 > line_y))
          )
            isValid = false;
        }
      }
    }

    if (isValid) return rect;
  }

  // 9,5 and 2,3 => 24
  return null;
};
