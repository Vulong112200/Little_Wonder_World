import type { MiniGameDefinition } from "../../contracts";
import { countCarrots } from "../games/count-carrots";

/** Thêm trò: thêm một dòng ở đây (docs/07 §4). Code từng trò chỉ tải khi mở. */
export const miniGames: MiniGameDefinition[] = [countCarrots];

export const findMiniGame = (id: string) => miniGames.find((game) => game.id === id);
