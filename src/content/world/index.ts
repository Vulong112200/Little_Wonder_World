import type { AreaDefinition } from "../../contracts";
import { carrotGarden } from "./areas/carrot-garden";
import { homeYard } from "./areas/home-yard";
import { littleVillage } from "./areas/little-village";
import { pondForest } from "./areas/pond-forest";

export { characters } from "./characters";

export const HOME_AREA_ID = "home-yard";
export const areas: AreaDefinition[] = [homeYard, carrotGarden, littleVillage, pondForest];

/** Khu theo ID; ID lạ (save cũ, content đã đổi) thì về sân nhà. */
export const getArea = (id: string): AreaDefinition => areas.find((area) => area.id === id) ?? homeYard;
