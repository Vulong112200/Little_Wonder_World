import { animalHomes, animals, foods } from "../../../content";
import type { Level } from "../../../contracts";
import { shuffle } from "../../kit";

export interface Round {
  ask: "home" | "food";
  animals: string[];
  /** Nơi ở hoặc thức ăn để chọn. */
  homes: string[];
}

const find = (animalId: string) => animals.find(({ id }) => id === animalId)!;
const answersOf = (animalId: string, ask: Round["ask"]) => Object.keys((ask === "home" ? find(animalId).homes : find(animalId).eats) ?? {});

/** Mọi đáp án đúng đều được nhận, không chỉ đáp án chính. ID nơi ở và thức ăn không trùng nhau. */
export const isHome = (animalId: string, homeId: string) =>
  answersOf(animalId, "home").includes(homeId) || answersOf(animalId, "food").includes(homeId);

/** Các con vật có đáp án chính khác nhau, để mỗi lượt không có hai chỗ giống hệt. */
function distinct(ids: string[], ask: Round["ask"], count: number): string[] {
  const seen = new Set<string>();
  return ids.filter((id) => {
    const main = answersOf(id, ask)[0]!;
    return !seen.has(main) && seen.add(main);
  }).slice(0, count);
}

export function createRounds(level: Level, random?: () => number): Round[] {
  const ask = level === "hard" ? "food" : "home";
  const order = shuffle(animals.filter(({ id }) => answersOf(id, ask).length > 0), random).map(({ id }) => id);

  const single = (id: string, others: number): Round => {
    const wrong = shuffle((ask === "home" ? animalHomes : foods).filter((home) => !isHome(id, home.id)), random).slice(0, others);
    return { ask, animals: [id], homes: shuffle([answersOf(id, ask)[0]!, ...wrong.map((home) => home.id)], random) };
  };
  const triple = (from: string[]): Round => {
    const group = distinct(from, ask, 3);
    return { ask, animals: group, homes: shuffle(group.map((id) => answersOf(id, ask)[0]!), random) };
  };

  if (level === "medium") {
    const first = triple(order);
    return [first, triple(order.filter((id) => !first.animals.includes(id)))];
  }
  if (level === "hard") return [...order.slice(0, 3).map((id) => single(id, 3)), triple(shuffle(order, random))];
  const [rounds, others] = level === "intro" ? [3, 1] : [4, 2];
  return order.slice(0, rounds).map((id) => single(id, others));
}

const askLine = (ask: Round["ask"], id: string) => `homes.${ask === "home" ? "ask" : "eat"}.${id}`;

/** Câu đọc đầu lượt; `animal` là con vật bé vừa chọn khi có nhiều con. */
export function promptOf({ ask, animals: group }: Round, animal = group.length === 1 ? group[0] : undefined): string {
  if (animal) return askLine(ask, animal);
  return ask === "home" ? "homes.instruction" : "homes.feed";
}

/** Giải thích bằng điều con vật cần, để bé tự nghĩ ra đáp án. */
export const hintOf = ({ ask }: Round, animal: string) => `homes.${ask === "home" ? "needs" : "likes"}.${animal}`;
