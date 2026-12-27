import type { MiniGameInfo } from "../../contracts";

export const animalHomesInfo: MiniGameInfo = {
  id: "animal-homes",
  titleId: "game.animal-homes",
  skillArea: "discovery",
  skillIds: {
    intro: ["discovery.animals", "discovery.habitats"],
    easy: ["discovery.animals", "discovery.habitats"],
    medium: ["discovery.animals", "discovery.habitats"],
    hard: ["discovery.animals", "discovery.food"],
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
  { id: "home-anthill", name: "tổ kiến" },
  { id: "home-kennel", name: "chuồng chó" },
  { id: "home-burrow", name: "hang thỏ" },
  { id: "home-cave", name: "hang đá" },
];

/** Mức hard: các bạn ăn gì. */
export const foods = [
  { id: "food-grass", name: "cỏ non" },
  { id: "food-nut", name: "hạt dẻ" },
  { id: "flower", name: "bông hoa" },
  { id: "food-grain", name: "hạt thóc" },
  { id: "food-worm", name: "con sâu" },
  { id: "food-bone", name: "khúc xương" },
];

/**
 * `needs`: vì sao nơi vừa chọn chưa hợp, đủ gợi ý để bé tự nghĩ ra nơi đúng.
 * `homes`: mọi nơi ở được chấp nhận và câu khẳng định tương ứng; nơi đầu tiên là nơi chính.
 * `likes`, `eats`: tương tự cho thức ăn; thiếu là chưa dùng ở mức hard.
 * Con vật sống được ở nhiều nơi thì phải liệt kê hết (docs/10 §3.4). Chưa có người rà soát (Q-06).
 */
export const animals: { id: string; name: string; needs: string; homes: Record<string, string>; likes?: string; eats?: Record<string, string> }[] = [
  { id: "fish", name: "bạn cá", needs: "Bạn cá cần có nước để bơi.", homes: { "home-pond": "Cá bơi dưới nước. Bạn ấy về nhà rồi!" } },
  { id: "bird", name: "bạn chim", needs: "Bạn chim thích ngủ ở trên cây cao.", homes: { "home-nest": "Chim ngủ trong tổ trên cây.", "home-tree-hole": "Có loài chim làm tổ trong hốc cây." }, likes: "Bạn chim thích món biết bò.", eats: { "food-worm": "Chim bắt sâu cho cây xanh tốt.", "food-grain": "Chim cũng nhặt hạt thóc." } },
  { id: "bee", name: "bạn ong", needs: "Bạn ong cần chỗ để làm mật.", homes: { "home-hive": "Ong làm mật trong tổ ong.", "home-tree-hole": "Ong cũng làm tổ trong hốc cây." }, likes: "Bạn ong thích thứ thơm và ngọt.", eats: { flower: "Ong hút mật từ bông hoa." } },
  { id: "chicken", name: "bạn gà", needs: "Bạn gà cần một cái chuồng nho nhỏ.", homes: { "home-coop": "Tối đến, gà vào chuồng ngủ." }, likes: "Bạn gà thích mổ thứ nho nhỏ.", eats: { "food-grain": "Gà mổ hạt thóc. Cục cục!", "food-worm": "Gà cũng thích ăn sâu.", "food-grass": "Gà cũng mổ cỏ non." } },
  { id: "squirrel", name: "bạn sóc", needs: "Bạn sóc thích chỗ ấm áp ở trên cây.", homes: { "home-tree-hole": "Sóc ngủ trong hốc cây ấm áp.", "home-nest": "Sóc cũng làm tổ trên cây." }, likes: "Bạn sóc thích gặm thứ cứng cứng.", eats: { "food-nut": "Sóc gặm hạt dẻ. Rộp rộp!" } },
  { id: "cow", name: "bạn bò", needs: "Bạn bò to lắm, cần cái chuồng thật rộng.", homes: { "home-barn": "Bò nằm nghỉ trong chuồng." }, likes: "Bạn bò thích nhai lá xanh.", eats: { "food-grass": "Bò nhai cỏ non. Ngon quá!" } },
  { id: "frog", name: "bạn ếch", needs: "Bạn ếch thích chỗ ướt để nhảy tõm.", homes: { "home-pond": "Ếch sống ở bờ ao." } },
  { id: "duck", name: "bạn vịt", needs: "Bạn vịt thích bơi lắm.", homes: { "home-pond": "Vịt bơi trên ao. Cạp cạp!", "home-coop": "Tối đến, vịt cũng vào chuồng ngủ." } },
  { id: "ant", name: "bạn kiến", needs: "Bạn kiến sống cùng cả đàn thật đông.", homes: { "home-anthill": "Cả đàn kiến sống trong tổ.", "home-tree-hole": "Có loài kiến làm tổ trong cây." } },
  { id: "dog", name: "bạn chó", needs: "Bạn chó cần cái nhà nhỏ ở gần chủ.", homes: { "home-kennel": "Chó ngủ trong chuồng của mình." }, likes: "Bạn chó thích gặm thứ thật cứng.", eats: { "food-bone": "Chó gặm khúc xương. Gâu gâu!" } },
  { id: "rabbit", name: "bạn thỏ", needs: "Bạn thỏ thích đào đất làm chỗ ngủ.", homes: { "home-burrow": "Thỏ rừng đào hang để ngủ." }, likes: "Bạn thỏ thích ăn lá xanh.", eats: { "food-grass": "Thỏ ăn cỏ non. Nhai nhai!" } },
  { id: "bear", name: "bạn gấu", needs: "Bạn gấu to lớn thích chỗ ngủ kín đáo.", homes: { "home-cave": "Gấu ngủ trong hang đá.", "home-tree-hole": "Có bạn gấu ngủ trong hốc cây to." } },
];
