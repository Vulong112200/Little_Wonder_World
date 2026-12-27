import { countCarrotsInfo } from "../../../content";
import type { MiniGameDefinition } from "../../../contracts";

export const countCarrots: MiniGameDefinition = { ...countCarrotsInfo, load: () => import("./CountCarrots") };
