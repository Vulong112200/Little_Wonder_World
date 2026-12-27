import type { MiniGameInfo } from "../../contracts";

export const animalHomesInfo: MiniGameInfo = {
  id: "animal-homes",
  titleId: "game.animal-homes",
  skillArea: "discovery",
  skillIds: {
    intro: ["discovery.animals", "discovery.habitats"],
    easy: ["discovery.animals", "discovery.habitats"],
    medium: ["discovery.animals", "discovery.habitats"],
  },
  ageRange: [4, 6],
  estimatedMinutes: 3,
  thumbnailAssetId: "animal-sign",
  instructionLineId: "homes.instruction",
};

export const animalHomes = [
  { id: "home-pond", name: "ao nước" },
  { id: "home-nest", name: "tổ chim trên cây" },
  { id: "home-hive", name: "tổ ong" },
  { id: "home-coop", name: "chuồng gà" },
  { id: "home-tree-hole", name: "hốc cây" },
  { id: "home-barn", name: "chuồng bò" },
];

/**
 * `homes`: mọi nơi ở được chấp nhận và câu khẳng định tương ứng; nơi đầu tiên là nơi chính.
 * Con vật sống được ở nhiều nơi thì phải liệt kê hết (docs/10 §3.4). Chưa có người rà soát (Q-06).
 */
export const animals: { id: string; name: string; homes: Record<string, string> }[] = [
  { id: "fish", name: "bạn cá", homes: { "home-pond": "Cá bơi dưới nước. Bạn ấy về nhà rồi!" } },
  { id: "bird", name: "bạn chim", homes: { "home-nest": "Chim ngủ trong tổ trên cây.", "home-tree-hole": "Có loài chim làm tổ trong hốc cây." } },
  { id: "bee", name: "bạn ong", homes: { "home-hive": "Ong làm mật trong tổ ong.", "home-tree-hole": "Ong cũng làm tổ trong hốc cây." } },
  { id: "chicken", name: "bạn gà", homes: { "home-coop": "Tối đến, gà vào chuồng ngủ." } },
  { id: "squirrel", name: "bạn sóc", homes: { "home-tree-hole": "Sóc ngủ trong hốc cây ấm áp.", "home-nest": "Sóc cũng làm tổ trên cây." } },
  { id: "cow", name: "bạn bò", homes: { "home-barn": "Bò nằm nghỉ trong chuồng." } },
];
