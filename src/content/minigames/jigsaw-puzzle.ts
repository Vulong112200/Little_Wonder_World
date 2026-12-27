import type { MiniGameInfo } from "../../contracts";

export const jigsawPuzzleInfo: MiniGameInfo = {
  id: "jigsaw-puzzle",
  titleId: "game.jigsaw-puzzle",
  skillArea: "logic",
  skillIds: {
    intro: ["logic.shapes"],
    easy: ["logic.part-whole", "logic.spatial"],
    medium: ["logic.part-whole", "logic.spatial"],
  },
  ageRange: [4, 6],
  estimatedMinutes: 3,
  thumbnailAssetId: "puzzle-table",
  instructionLineId: "puzzle.instruction",
};

export const puzzleShapes = ["shape-circle", "shape-square", "shape-triangle"];
/** Tranh 400 x 300; các phần khi cắt ra phải khác nhau rõ. */
export const puzzlePictures = ["pic-house", "pic-boat", "pic-tree"];
