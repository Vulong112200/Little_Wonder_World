import { findObjectsInfo } from "../../../content";
import type { MiniGameDefinition } from "../../../contracts";

export const findObjects: MiniGameDefinition = { ...findObjectsInfo, load: () => import("./FindObjects") };
