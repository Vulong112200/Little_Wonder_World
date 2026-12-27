import { findItems, paintedShapes, paints } from "../../../content";
import type { Level } from "../../../contracts";
import { shuffle } from "../../kit";

export interface Round {
  target: string;
  choices: string[];
}

export function createRounds(level: Level, random?: () => number): Round[] {
  if (level === "medium") {
    const all = paintedShapes.flatMap((shape) => paints.map((paint) => ({ shape: shape.id, paint: paint.id })));
    return shuffle(all, random).slice(0, 5).map(({ shape, paint }) => {
      const otherPaint = shuffle(paints, random).find(({ id }) => id !== paint)!.id;
      const otherShape = shuffle(paintedShapes, random).find(({ id }) => id !== shape)!.id;
      // Cùng vật khác màu, và khác vật cùng màu: phải nghe cả hai phần của câu.
      return { target: `${shape}-${paint}`, choices: shuffle([`${shape}-${paint}`, `${shape}-${otherPaint}`, `${otherShape}-${paint}`], random) };
    });
  }
  const [rounds, others] = level === "intro" ? [4, 1] : [5, 2];
  return shuffle(findItems, random).slice(0, rounds).map((target) => {
    const pool = findItems.filter(({ id, group }) => id !== target.id && (level !== "intro" || group !== target.group));
    const wrong = shuffle(pool, random).slice(0, others);
    return { target: target.id, choices: shuffle([target, ...wrong], random).map(({ id }) => id) };
  });
}
