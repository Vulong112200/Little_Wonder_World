import { puzzlePictures, puzzleShapes } from "../../../content";
import type { Level } from "../../../contracts";
import { shuffle } from "../../kit";

/** Mảnh và chỗ trống khớp nhau khi trùng ID. */
export interface Round {
  /** null: ghép hình cơ bản vào bóng. */
  picture: string | null;
  cols: number;
  rows: number;
  slots: string[];
  /** Thứ tự các mảnh trong khay. */
  pieces: string[];
}

export function createRounds(level: Level, random?: () => number): Round[] {
  if (level === "intro") {
    return [2, 3, 3].map((count) => {
      const slots = shuffle(puzzleShapes, random).slice(0, count).map(({ id }) => id);
      return { picture: null, cols: count, rows: 1, slots, pieces: shuffle(slots, random) };
    });
  }
  const grids = level === "easy" ? [[2, 1], [3, 1], [3, 1]] : [[2, 2], [2, 2]];
  const pictures = shuffle(puzzlePictures, random);
  return grids.map(([cols, rows], i) => {
    const slots = Array.from({ length: cols! * rows! }, (_, n) => String(n));
    return { picture: pictures[i]!.id, cols: cols!, rows: rows!, slots, pieces: shuffle(slots, random) };
  });
}

/** Phần tranh 400 x 300 của một mảnh, dạng viewBox. */
export function pieceViewBox({ cols, rows }: Round, slot: string): string {
  const n = Number(slot);
  const w = 400 / cols;
  const h = 300 / rows;
  return `${(n % cols) * w} ${Math.floor(n / cols) * h} ${w} ${h}`;
}
