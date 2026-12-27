import { gameText } from "./locales/vi/games";
import { text } from "./locales/vi/text";
import { worldText } from "./locales/vi/world";

export { text };
export { countCarrotsInfo } from "./minigames/count-carrots";
export { artColors, artCornerInfo, artPictures, artStamps, artTools } from "./minigames/art-corner";
export { animalHomes, animalHomesInfo, animals, foods } from "./minigames/animal-homes";
export { findItems, findObjectsInfo, paintedShapes, paints, roomItems, roomPlaces } from "./minigames/find-objects";
export { jigsawPuzzleInfo, puzzlePictures, puzzleShapes } from "./minigames/jigsaw-puzzle";
export { skills } from "./skills";
export { stickers, stickerIdFor, stickerAsset } from "./stickers";
export { activityOf, areas, characters, getArea, HOME_AREA_ID } from "./world";

const all: Record<string, string> = { ...text, ...worldText, ...gameText };

/** Chữ theo ID nằm trong content. Test content bảo đảm mọi ID được dùng đều có chữ. */
export const textOf = (id: string): string => all[id] ?? "";

/** Mọi câu cần file giọng; chữ dành cho người lớn không đọc. */
export const spokenLines = Object.fromEntries(Object.entries(all).filter(([id]) => !/^(parent|start)\./.test(id)));
