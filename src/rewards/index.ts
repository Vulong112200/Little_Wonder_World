import { stickerIdFor } from "../content";
import type { MiniGameResult, SaveData } from "../contracts";

export interface Granted {
  save: SaveData;
  /** Chỉ những sticker chưa từng có. */
  newStickerIds: string[];
}

/** Lần đầu xong một mức: một sticker. Lần đầu xong trò: dấu ấn trong khu. Chơi lại không thêm gì (docs/04 §7). */
export function rewardResult(save: SaveData, result: MiniGameResult, completedFlag: string | undefined): Granted {
  if (result.outcome === "exited") return { save, newStickerIds: [] };
  const { flags } = save.world;
  const marked = completedFlag && !flags.includes(completedFlag)
    ? { ...save, world: { ...save.world, flags: [...flags, completedFlag] } }
    : save;
  return addSticker(marked, stickerIdFor(result.gameId, result.level));
}

export function addSticker(save: SaveData, stickerId: string): Granted {
  const { stickerIds } = save.rewards;
  if (stickerIds.includes(stickerId)) return { save, newStickerIds: [] };
  return { save: { ...save, rewards: { stickerIds: [...stickerIds, stickerId] } }, newStickerIds: [stickerId] };
}
