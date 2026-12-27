import type { MiniGameInfo } from "../../contracts";

export const jigsawPuzzleInfo: MiniGameInfo = {
  id: "jigsaw-puzzle",
  titleId: "game.jigsaw-puzzle",
  skillArea: "logic",
  skillIds: {
    intro: ["logic.shapes"],
    easy: ["logic.part-whole", "logic.spatial"],
    medium: ["logic.part-whole", "logic.spatial"],
    hard: ["logic.patterns", "logic.part-whole", "logic.spatial"],
  },
  ageRange: [4, 6],
  estimatedMinutes: 3,
  thumbnailAssetId: "puzzle-table",
  hostAssetId: "cat",
  backgroundAssetId: "bg-home-yard",
  instructionLineId: "puzzle.instruction",
};

export const puzzleShapes = [
  { id: "shape-circle", name: "hình tròn" },
  { id: "shape-square", name: "hình vuông" },
  { id: "shape-triangle", name: "hình tam giác" },
  { id: "shape-rectangle", name: "hình chữ nhật" },
];
/** Tranh 400 x 300; các phần khi cắt ra phải khác nhau rõ. */
export const puzzlePictures = [
  { id: "pic-house", name: "ngôi nhà" },
  { id: "pic-boat", name: "chiếc thuyền" },
  { id: "pic-tree", name: "cây táo" },
  { id: "pic-bus", name: "chiếc xe buýt" },
  { id: "pic-fish", name: "con cá" },
  { id: "pic-snowman", name: "người tuyết" },
];
