import { LEVELS, type Level } from "../contracts";

export interface Sticker {
  id: string;
  titleId: string;
  assetId: string;
}

export const stickerIdFor = (gameId: string, level: Level) => `${gameId}-${level}`;

const game = (gameId: string, ...assets: [intro: string, easy: string, medium: string, hard: string]): Sticker[] =>
  LEVELS.map((level, i) => ({
    id: stickerIdFor(gameId, level), titleId: `game.${gameId}`, assetId: assets[i]!,
  }));

/** Phần thưởng cố định, biết trước: 16 sticker từ bốn trò và 8 sticker khám phá (docs/04 §7). */
export const stickers: Sticker[] = [
  ...game("count-carrots", "carrot", "basket-full", "bear", "carrot-patch"),
  ...game("find-objects", "ball", "key", "duck", "star"),
  ...game("jigsaw-puzzle", "shape-circle", "pic-house", "pic-boat", "pic-tree"),
  ...game("animal-homes", "fish", "bird", "cow", "dog"),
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
