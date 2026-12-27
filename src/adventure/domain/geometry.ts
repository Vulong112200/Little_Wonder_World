import type { Point } from "../../contracts";

export const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
export const interpolate = (a: Point, b: Point, t: number): Point => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

const cross = (o: Point, a: Point, b: Point) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
const edges = (polygon: readonly Point[]) => polygon.map((a, i) => [a, polygon[(i + 1) % polygon.length]!] as const);

/** Lồi và đi một chiều: mọi góc rẽ cùng hướng, tổng góc đúng một vòng. */
export function isConvex(polygon: readonly Point[]): boolean {
  if (polygon.length < 3) return false;
  let turned = 0;
  let sign = 0;
  for (const [a, b] of edges(polygon)) {
    const c = polygon[(polygon.indexOf(b) + 1) % polygon.length]!;
    const turn = cross(a, b, c);
    if (turn === 0 || (sign !== 0 && Math.sign(turn) !== sign)) return false;
    sign = Math.sign(turn);
    turned += Math.atan2(turn, (b.x - a.x) * (c.x - b.x) + (b.y - a.y) * (c.y - b.y));
  }
  return Math.abs(Math.abs(turned) - 2 * Math.PI) < 1e-6;
}

export function contains(polygon: readonly Point[], point: Point): boolean {
  const sides = edges(polygon).map(([a, b]) => cross(a, b, point));
  return sides.every((side) => side >= -1e-6) || sides.every((side) => side <= 1e-6);
}

/** Điểm trong đa giác lồi gần `point` nhất. */
export function nearestInside(polygon: readonly Point[], point: Point): Point {
  if (contains(polygon, point)) return point;
  let best = polygon[0]!;
  for (const [a, b] of edges(polygon)) {
    const length2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
    const t = ((point.x - a.x) * (b.x - a.x) + (point.y - a.y) * (b.y - a.y)) / length2;
    const candidate = interpolate(a, b, Math.min(1, Math.max(0, t)));
    if (distance(candidate, point) < distance(best, point)) best = candidate;
  }
  return best;
}
