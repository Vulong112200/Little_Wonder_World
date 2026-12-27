import { findItems, paintedShapes, paints, roomItems, roomPlaces } from "../../../content";
import type { Level } from "../../../contracts";
import { shuffle } from "../../kit";

export interface Choice {
  item: string;
  /** Chỗ để đồ trong phòng; null là bày trên thẻ. */
  place: string | null;
}

export interface Round {
  target: Choice;
  choices: Choice[];
}

const card = (item: string): Choice => ({ item, place: null });

export function createRounds(level: Level, random?: () => number): Round[] {
  if (level === "hard") {
    // Hai món giống nhau ở hai chỗ, thêm một món khác: phải nghe cả tên đồ lẫn vị trí.
    return shuffle(roomPlaces, random).map(({ id }) => {
      const [item, otherItem] = shuffle(roomItems, random) as [string, string];
      const [twin, other] = shuffle(roomPlaces.map((place) => place.id).filter((place) => place !== id), random) as [string, string];
      const target = { item, place: id };
      return { target, choices: [target, { item, place: twin }, { item: otherItem, place: other }] };
    });
  }
  if (level === "medium") {
    const all = paintedShapes.flatMap((shape) => paints.map((paint) => ({ shape: shape.id, paint: paint.id })));
    return shuffle(all, random).slice(0, 5).map(({ shape, paint }) => {
      const otherPaint = shuffle(paints, random).find(({ id }) => id !== paint)!.id;
      const otherShape = shuffle(paintedShapes, random).find(({ id }) => id !== shape)!.id;
      // Cùng vật khác màu, và khác vật cùng màu: phải nghe cả hai phần của câu.
      const target = card(`${shape}-${paint}`);
      return { target, choices: shuffle([target, card(`${shape}-${otherPaint}`), card(`${otherShape}-${paint}`)], random) };
    });
  }
  const [rounds, others] = level === "intro" ? [4, 1] : [5, 2];
  return shuffle(findItems, random).slice(0, rounds).map((item) => {
    const pool = findItems.filter(({ id, group }) => id !== item.id && (level !== "intro" || group !== item.group));
    const target = card(item.id);
    return { target, choices: shuffle([target, ...shuffle(pool, random).slice(0, others).map(({ id }) => card(id))], random) };
  });
}

const where = ({ place }: Choice, line: "where" | "here") => (place ? [`find.${line}.${place}`] : []);

/** Câu đọc: đề, khen, và gọi tên thứ bé vừa chạm (chạm nào cũng học được một từ). */
export const promptOf = ({ target }: Round) => [`find.ask.${target.item}`, ...where(target, "where")];
export const praiseOf = ({ target }: Round) => [`find.right.${target.item}`, ...where(target, "here")];
export const correctionOf = ({ target }: Round, chosen: Choice) =>
  target.place ? [`find.this.${chosen.item}`, ...where(chosen, "here"), ...where(target, "where")] : [`find.this.${chosen.item}`, `find.again.${target.item}`];
