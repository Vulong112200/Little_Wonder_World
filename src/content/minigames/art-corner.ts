import type { Level, MiniGameInfo } from "../../contracts";

export const artCornerInfo: MiniGameInfo = {
  id: "art-corner",
  titleId: "game.art-corner",
  skillArea: "creativity",
  skillIds: {
    intro: ["creativity.colors", "creativity.choice"],
    easy: ["creativity.colors", "creativity.choice"],
    medium: ["creativity.colors", "creativity.choice", "creativity.compose"],
    hard: ["creativity.colors", "creativity.choice", "creativity.compose"],
  },
  ageRange: [4, 6],
  estimatedMinutes: 4,
  thumbnailAssetId: "easel",
  hostAssetId: "hedgehog",
  backgroundAssetId: "bg-little-village",
  instructionLineId: "art.instruction",
};

export const artColors = [
  { id: "red", name: "màu đỏ", hex: "#e4574c" },
  { id: "yellow", name: "màu vàng", hex: "#ffd23f" },
  { id: "blue", name: "màu xanh dương", hex: "#4f93dc" },
  { id: "green", name: "màu xanh lá", hex: "#5fb85a" },
  { id: "orange", name: "màu cam", hex: "#f59134" },
  { id: "pink", name: "màu hồng", hex: "#f59ab8" },
  { id: "purple", name: "màu tím", hex: "#9468c9" },
  { id: "brown", name: "màu nâu", hex: "#96673f" },
];

/** Hình dán: dùng lại hình và tên đã có. */
export const artStamps = [
  { id: "flower", nameId: "find.name.flower" },
  { id: "star", nameId: "find.name.star" },
  { id: "butterfly", nameId: "object.butterfly" },
  { id: "bird", nameId: "homes.animal.bird" },
  { id: "tree", nameId: "find.name.tree" },
  { id: "rabbit", nameId: "character.player-rabbit" },
  { id: "fish", nameId: "homes.animal.fish" },
  { id: "cloud", nameId: "find.name.cloud" },
];

/** Số màu và số hình dán theo mức. */
export const artTools: Record<Level, { colors: number; stamps: number }> = {
  intro: { colors: 4, stamps: 0 },
  easy: { colors: 6, stamps: 0 },
  medium: { colors: 8, stamps: 4 },
  hard: { colors: 8, stamps: 8 },
};

/** Đường nét của tranh nằm ở minigames/games/art-corner/pictures.tsx. Mức hard là cảnh trống để bé tự dựng. */
export const artPictures: { id: string; level: Level; name: string }[] = [
  { id: "fish", level: "intro", name: "con cá" },
  { id: "mushroom", level: "intro", name: "cây nấm" },
  { id: "balloon", level: "intro", name: "khinh khí cầu" },
  { id: "house", level: "easy", name: "ngôi nhà" },
  { id: "boat", level: "easy", name: "chiếc thuyền" },
  { id: "butterfly", level: "easy", name: "con bướm" },
  { id: "train", level: "medium", name: "đoàn tàu" },
  { id: "cake", level: "medium", name: "bánh sinh nhật" },
  { id: "rocket", level: "medium", name: "tên lửa" },
  { id: "meadow", level: "hard", name: "đồng cỏ" },
  { id: "beach", level: "hard", name: "bãi biển" },
  { id: "night", level: "hard", name: "bầu trời đêm" },
];
