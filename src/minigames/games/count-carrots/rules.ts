import type { Level } from "../../../contracts";
import { shuffle } from "../../kit";

/** Nhổ cà rốt vào giỏ, rồi có thể trả lời bằng thẻ số. */
export interface PickRound {
  kind: "count" | "take" | "add" | "left";
  /** Số củ có sẵn trong giỏ (chỉ `add`): bé đếm tiếp từ số này. */
  start: number;
  /** Số củ trên luống; nhiều hơn target nghĩa là bé phải tự dừng, trừ `left` thì tự dừng hộ. */
  field: number;
  /** Số củ cần nhổ. */
  target: number;
  /** Thẻ số để chọn sau khi nhổ; null là không có bước này. */
  cards: number[] | null;
  answer: number;
}

/** So hai nhóm. */
export interface CompareRound {
  kind: "more" | "fewer";
  groups: [number, number];
  answer: number;
}

export type Round = PickRound | CompareRound;

/** Bộ sinh số ngẫu nhiên truyền vào để test được. */
type Random = () => number;
const between = (min: number, max: number, random: Random = Math.random) => min + Math.floor(random() * (max - min + 1));

/** `others` thẻ khác đáp án, chọn trong các số gần nhất, không vượt min..max. */
function cardsFor(answer: number, others: number, min: number, max: number, random?: Random): number[] {
  const near = shuffle([answer - 2, answer - 1, answer + 1, answer + 2].filter((n) => n >= min && n <= max), random)
    .sort((a, b) => Math.abs(a - answer) - Math.abs(b - answer));
  return shuffle([answer, ...near.slice(0, others)], random);
}

const count = (n: number, cards: number[] | null): PickRound => ({ kind: "count", start: 0, field: n, target: n, cards, answer: n });

function compare(kind: CompareRound["kind"], random?: Random): CompareRound {
  const small = between(2, 5, random);
  const groups = shuffle([small, small + between(2, 3, random)], random) as [number, number];
  return { kind, groups, answer: kind === "more" ? Math.max(...groups) : Math.min(...groups) };
}

function add(random?: Random): PickRound {
  const start = between(2, 5, random);
  const target = between(1, 3, random);
  const answer = start + target;
  return { kind: "add", start, field: target, target, cards: cardsFor(answer, 2, 1, 10, random), answer };
}

function left(random?: Random): PickRound {
  const field = between(4, 7, random);
  const target = between(1, 3, random);
  const answer = field - target;
  return { kind: "left", start: 0, field, target, cards: cardsFor(answer, 2, 1, 10, random), answer };
}

export function createRounds(level: Level, random?: Random): Round[] {
  if (level === "intro") return shuffle([1, 2, 3], random).map((n) => count(n, null));
  if (level === "hard") {
    const n = between(6, 10, random);
    return [count(n, cardsFor(n, 2, 5, 10, random)), compare("more", random), add(random), compare("fewer", random), left(random)];
  }
  const targets = shuffle([1, 2, 3, 4, 5], random).slice(0, 4);
  if (level === "medium") return targets.map((n) => ({ kind: "take", start: 0, field: n + 2, target: n, cards: null, answer: n }));
  return targets.map((n) => count(n, cardsFor(n, 1, 1, 5, random)));
}

/** Câu đọc đầu lượt. */
export function promptOf(round: Round): string[] {
  switch (round.kind) {
    case "count": return ["carrots.pick"];
    case "take": return [`carrots.take.${round.target}`];
    case "add": return [`carrots.have.${round.start}`, `carrots.add.${round.target}`];
    case "left": return [`carrots.have.${round.field}`, `carrots.give.${round.target}`];
    default: return [`carrots.${round.kind}`];
  }
}

/** Chạm lại củ đã nhổ không tăng số đếm. */
export const pick = (picked: readonly number[], id: number) => (picked.includes(id) ? picked : [...picked, id]);
