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
  hostAssetId: "turtle",
  backgroundAssetId: "bg-pond-forest",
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
 * `needs`: vì sao nơi vừa chọn chưa hợp, đủ gợi ý để bé tự nghĩ ra nơi đúng.
 * `homes`: mọi nơi ở được chấp nhận và câu khẳng định tương ứng; nơi đầu tiên là nơi chính.
 * Con vật sống được ở nhiều nơi thì phải liệt kê hết (docs/10 §3.4). Chưa có người rà soát (Q-06).
 */
export const animals: { id: string; name: string; needs: string; homes: Record<string, string> }[] = [
  { id: "fish", name: "bạn cá", needs: "Bạn cá cần có nước để bơi.", homes: { "home-pond": "Cá bơi dưới nước. Bạn ấy về nhà rồi!" } },
  { id: "bird", name: "bạn chim", needs: "Bạn chim thích ngủ ở trên cây cao.", homes: { "home-nest": "Chim ngủ trong tổ trên cây.", "home-tree-hole": "Có loài chim làm tổ trong hốc cây." } },
  { id: "bee", name: "bạn ong", needs: "Bạn ong cần chỗ để làm mật.", homes: { "home-hive": "Ong làm mật trong tổ ong.", "home-tree-hole": "Ong cũng làm tổ trong hốc cây." } },
  { id: "chicken", name: "bạn gà", needs: "Bạn gà cần một cái chuồng nho nhỏ.", homes: { "home-coop": "Tối đến, gà vào chuồng ngủ." } },
  { id: "squirrel", name: "bạn sóc", needs: "Bạn sóc thích chỗ ấm áp ở trên cây.", homes: { "home-tree-hole": "Sóc ngủ trong hốc cây ấm áp.", "home-nest": "Sóc cũng làm tổ trên cây." } },
  { id: "cow", name: "bạn bò", needs: "Bạn bò to lắm, cần cái chuồng thật rộng.", homes: { "home-barn": "Bò nằm nghỉ trong chuồng." } },
];
