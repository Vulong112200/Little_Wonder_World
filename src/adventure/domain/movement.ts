import type { Point } from "../../contracts";
import { distance, interpolate } from "./geometry";

export interface Move {
  id: number;
  from: Point;
  to: Point;
  startedAt: number;
  durationMs: number;
}

/** Đơn vị thế giới mỗi giây; đi hết khu rộng nhất dưới 2 giây (docs/04 §3). */
export const WALK_SPEED = 850;
export const RUN_SPEED = 1700;

export function createMove(id: number, from: Point, to: Point, now: number, speed = WALK_SPEED): Move {
  return { id, from, to, startedAt: now, durationMs: Math.max(120, (distance(from, to) / speed) * 1000) };
}

export function positionAt(move: Move, now: number): Point {
  return interpolate(move.from, move.to, Math.min(1, Math.max(0, (now - move.startedAt) / move.durationMs)));
}
