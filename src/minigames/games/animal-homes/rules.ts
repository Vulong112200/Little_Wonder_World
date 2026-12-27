import { animalHomes, animals } from "../../../content";
import type { Level } from "../../../contracts";
import { shuffle } from "../../kit";

export interface Round {
  animals: string[];
  homes: string[];
}

const homesOf = (animalId: string) => Object.keys(animals.find(({ id }) => id === animalId)!.homes);

/** Mọi nơi ở đúng đều được nhận, không chỉ nơi chính. */
export const isHome = (animalId: string, homeId: string) => homesOf(animalId).includes(homeId);

export function createRounds(level: Level, random?: () => number): Round[] {
  const order = shuffle(animals, random).map(({ id }) => id);
  if (level === "medium") {
    return [order.slice(0, 3), order.slice(3, 6)].map((group) => ({
      animals: group, homes: shuffle(group.map((id) => homesOf(id)[0]!), random),
    }));
  }
  const [rounds, others] = level === "intro" ? [3, 1] : [4, 2];
  return order.slice(0, rounds).map((id) => {
    const wrong = shuffle(animalHomes.filter((home) => !isHome(id, home.id)), random).slice(0, others);
    return { animals: [id], homes: shuffle([homesOf(id)[0]!, ...wrong.map((home) => home.id)], random) };
  });
}
