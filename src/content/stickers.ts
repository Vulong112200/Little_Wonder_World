import { LEVELS, type Level } from "../contracts";

export interface Sticker {
  id: string;
  titleId: string;
  assetId: string;
}

export const stickerIdFor = (gameId: string, level: Level) => `${gameId}-${level}`;

type Picture = [assetId: string, titleId: string];
const game = (gameId: string, ...pictures: [intro: Picture, easy: Picture, medium: Picture, hard: Picture]): Sticker[] =>
  LEVELS.map((level, i) => ({
    id: stickerIdFor(gameId, level), assetId: pictures[i]![0], titleId: pictures[i]![1],
  }));

/** Phần thưởng cố định, biết trước: 20 sticker từ năm trò và 8 sticker khám phá (docs/04 §7). */
export const stickers: Sticker[] = [
  ...game("count-carrots", ["carrot", "find.name.carrot"], ["basket-full", "carrots.basket"], ["bear", "character.npc-bear"], ["carrot-patch", "object.carrot-patch"]),
  ...game("find-objects", ["ball", "find.name.ball"], ["key", "find.name.key"], ["duck", "character.npc-duck"], ["star", "find.name.star"]),
  ...game("jigsaw-puzzle", ["shape-circle", "puzzle.name.shape-circle"], ["pic-house", "puzzle.name.pic-house"], ["pic-boat", "puzzle.name.pic-boat"], ["pic-tree", "puzzle.name.pic-tree"]),
  ...game("animal-homes", ["fish", "homes.animal.fish"], ["bird", "homes.animal.bird"], ["cow", "homes.animal.cow"], ["dog", "homes.animal.dog"]),
  ...game("art-corner", ["palette", "art.palette"], ["easel", "object.easel"], ["rainbow", "art.rainbow"], ["hedgehog", "character.npc-hedgehog"]),
  { id: "find-house-door", titleId: "object.house-door", assetId: "house-door" },
  { id: "find-flower", titleId: "object.flower-pot", assetId: "flower-pot" },
  { id: "find-watering-can", titleId: "object.watering-can", assetId: "watering-can" },
  { id: "find-butterfly", titleId: "object.butterfly", assetId: "butterfly" },
  { id: "find-doorbell", titleId: "object.doorbell", assetId: "doorbell" },
  { id: "find-mailbox", titleId: "object.mailbox", assetId: "mailbox" },
  { id: "find-frog", titleId: "object.frog", assetId: "frog" },
  { id: "find-hedgehog", titleId: "object.bush", assetId: "bush" },
];

export const stickerAsset = (id: string) => stickers.find((sticker) => sticker.id === id)?.assetId;
