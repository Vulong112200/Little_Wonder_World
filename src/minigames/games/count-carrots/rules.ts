import type { Level } from "../../../contracts";
import { shuffle } from "../../kit";

export interface Round {
  /** Số củ đúng. */
  target: number;
  /** Số củ trên luống; nhiều hơn target nghĩa là bé phải tự dừng. */
  field: number;
  /** Hai thẻ số để chọn sau khi đếm; null là không có bước này. */
  cards: number[] | null;
}

export const MAX_COUNT = 5;

export function createRounds(level: Level, random?: () => number): Round[] {
  if (level === "intro") return shuffle([1, 2, 3], random).map((n) => ({ target: n, field: n, cards: null }));
  const targets = shuffle([1, 2, 3, 4, 5], random).slice(0, 4);
  if (level === "medium") return targets.map((n) => ({ target: n, field: n + 2, cards: null }));
  return targets.map((n) => ({ target: n, field: n, cards: shuffle([n, n === MAX_COUNT ? n - 1 : n + 1], random) }));
}

/** Chạm lại củ đã nhổ không tăng số đếm. */
export const pick = (picked: readonly number[], id: number) => (picked.includes(id) ? picked : [...picked, id]);
