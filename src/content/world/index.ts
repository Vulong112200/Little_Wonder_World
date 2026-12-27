import type { AreaDefinition } from "../../contracts";
import { carrotGarden } from "./areas/carrot-garden";
import { homeYard } from "./areas/home-yard";
import { littleVillage } from "./areas/little-village";
import { pondForest } from "./areas/pond-forest";

export { characters } from "./characters";

export const HOME_AREA_ID = "home-yard";
export const areas: AreaDefinition[] = [homeYard, carrotGarden, littleVillage, pondForest];

/** Vật hoạt động của một trò, và NPC mời chơi trò đó. */
export function activityOf(gameId: string) {
  for (const { objects } of areas) {
    for (const object of objects) {
      if (object.kind !== "activity" || object.gameId !== gameId) continue;
      const npc = objects.find((other) => other.kind === "npc" && other.activityObjectId === object.id);
      return { activity: object, thanksLineId: npc?.kind === "npc" ? npc.after?.lineIds[0] : undefined };
    }
  }
  return null;
}

/** Khu theo ID; ID lạ (save cũ, content đã đổi) thì về sân nhà. */
export const getArea = (id: string): AreaDefinition => areas.find((area) => area.id === id) ?? homeYard;
