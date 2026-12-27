import type { MiniGameInfo } from "../../contracts";

export const countCarrotsInfo: MiniGameInfo = {
  id: "count-carrots",
  titleId: "game.count-carrots",
  skillArea: "math",
  skillIds: {
    intro: ["math.count-1-5", "math.one-to-one"],
    easy: ["math.count-1-5", "math.one-to-one", "math.number-symbol"],
    medium: ["math.count-1-5", "math.one-to-one", "math.number-symbol"],
    hard: ["math.count-6-10", "math.number-symbol", "math.compare", "math.add-take"],
  },
  ageRange: [4, 6],
  estimatedMinutes: 3,
  thumbnailAssetId: "basket-full",
  hostAssetId: "bear",
  backgroundAssetId: "bg-carrot-garden",
  instructionLineId: "carrots.instruction",
};
