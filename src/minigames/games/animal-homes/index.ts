import { animalHomesInfo } from "../../../content";
import type { MiniGameDefinition } from "../../../contracts";

export const animalHomes: MiniGameDefinition = { ...animalHomesInfo, load: () => import("./AnimalHomes") };
