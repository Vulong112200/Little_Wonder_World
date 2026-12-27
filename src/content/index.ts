import { gameText } from "./locales/vi/games";
import { text } from "./locales/vi/text";
import { worldText } from "./locales/vi/world";

export { text };
export { countCarrotsInfo } from "./minigames/count-carrots";
export { stickers, stickerIdFor, stickerAsset } from "./stickers";
export { activityOf, areas, characters, getArea, HOME_AREA_ID } from "./world";

const all: Record<string, string> = { ...text, ...worldText, ...gameText };

/** Chữ theo ID nằm trong content. Test content bảo đảm mọi ID được dùng đều có chữ. */
export const textOf = (id: string): string => all[id] ?? "";
