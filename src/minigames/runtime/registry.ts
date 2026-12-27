import type { MiniGameDefinition } from "../../contracts";
import { animalHomes } from "../games/animal-homes";
import { countCarrots } from "../games/count-carrots";
import { findObjects } from "../games/find-objects";
import { jigsawPuzzle } from "../games/jigsaw-puzzle";

/** Thêm trò: thêm một dòng ở đây (docs/07 §4). Code từng trò chỉ tải khi mở. */
export const miniGames: MiniGameDefinition[] = [findObjects, countCarrots, jigsawPuzzle, animalHomes];

export const findMiniGame = (id: string) => miniGames.find((game) => game.id === id);
