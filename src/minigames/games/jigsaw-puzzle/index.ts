import { jigsawPuzzleInfo } from "../../../content";
import type { MiniGameDefinition } from "../../../contracts";

export const jigsawPuzzle: MiniGameDefinition = { ...jigsawPuzzleInfo, load: () => import("./JigsawPuzzle") };
