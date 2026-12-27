import { puzzlePictures, puzzleShapes } from "../../../content";
import type { Level } from "../../../contracts";
import { shuffle } from "../../kit";

/** Mẫu lặp: đoán hình đến tiếp theo. */
export interface PatternRound {
  kind: "pattern";
  /** Các hình đã có; hình cần tìm nằm ngay sau. */
  shown: string[];
  answer: string;
  choices: string[];
}

/** Mảnh và chỗ trống khớp nhau khi trùng ID. */
export interface PuzzleRound {
  kind: "puzzle";
  /** null: ghép hình cơ bản vào bóng. */
  picture: string | null;
  cols: number;
  rows: number;
  slots: string[];
  /** Thứ tự các mảnh trong khay. */
  pieces: string[];
}

export type Round = PuzzleRound | PatternRound;

/** Một đoạn lặp, viết bằng chỉ số hình, và số hình đã hiện trước chỗ cần đoán: luôn đủ hai lần lặp. */
const PATTERNS: [unit: number[], shown: number][] = [[[0, 1], 5], [[0, 0, 1], 7], [[0, 1, 2], 6]];

function pattern([unit, length]: [number[], number], random?: () => number): PatternRound {
  const shapes = shuffle(puzzleShapes, random).map(({ id }) => id);
  const at = (i: number) => shapes[unit[i % unit.length]!]!;
  return {
    kind: "pattern", shown: Array.from({ length }, (_, i) => at(i)), answer: at(length),
    choices: shuffle([...new Set(unit)].map((i) => shapes[i]!), random),
  };
}

function puzzle(picture: string, cols: number, rows: number, random?: () => number): PuzzleRound {
  const slots = Array.from({ length: cols * rows }, (_, n) => String(n));
  return { kind: "puzzle", picture, cols, rows, slots, pieces: shuffle(slots, random) };
}

export function createRounds(level: Level, random?: () => number): Round[] {
  if (level === "intro") {
    return [2, 3, 3].map((count) => {
      const slots = shuffle(puzzleShapes, random).slice(0, count).map(({ id }) => id);
      return { kind: "puzzle", picture: null, cols: count, rows: 1, slots, pieces: shuffle(slots, random) };
    });
  }
  const pictures = shuffle(puzzlePictures, random).map(({ id }) => id);
  if (level === "hard") return [...PATTERNS.map((each) => pattern(each, random)), puzzle(pictures[0]!, 3, 2, random)];
  const grids = level === "easy" ? [[2, 1], [3, 1], [3, 1]] : [[2, 2], [2, 2]];
  return grids.map(([cols, rows], i) => puzzle(pictures[i]!, cols!, rows!, random));
}

/** Phần tranh 400 x 300 của một mảnh, dạng viewBox. */
export function pieceViewBox({ cols, rows }: PuzzleRound, slot: string): string {
  const n = Number(slot);
  const w = 400 / cols;
  const h = 300 / rows;
  return `${(n % cols) * w} ${Math.floor(n / cols) * h} ${w} ${h}`;
}
