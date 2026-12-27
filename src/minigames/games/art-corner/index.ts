import { artCornerInfo } from "../../../content";
import type { MiniGameDefinition } from "../../../contracts";

export const artCorner: MiniGameDefinition = { ...artCornerInfo, load: () => import("./ArtCorner") };
