import type { MiniGameInfo } from "../../contracts";

export const findObjectsInfo: MiniGameInfo = {
  id: "find-objects",
  titleId: "game.find-objects",
  skillArea: "vietnamese",
  skillIds: {
    intro: ["vi.vocab-objects"],
    easy: ["vi.vocab-objects"],
    medium: ["vi.vocab-objects", "vi.listen-follow"],
  },
  ageRange: [4, 6],
  estimatedMinutes: 3,
  thumbnailAssetId: "basket-tidy",
  hostAssetId: "duck",
  backgroundAssetId: "bg-little-village",
  instructionLineId: "find.instruction",
};

/** Đồ vật cho trò Tìm đồ vật. `name` ghép vào câu đọc ở locales/vi/games.ts. Tránh từ khác vùng miền (docs/10 §3.2). */
export const findItems = [
  { id: "ball", group: "things", name: "quả bóng" },
  { id: "book", group: "things", name: "quyển sách" },
  { id: "key", group: "things", name: "chiếc chìa khóa" },
  { id: "clock", group: "things", name: "chiếc đồng hồ" },
  { id: "carrot", group: "food", name: "củ cà rốt" },
  { id: "apple", group: "food", name: "quả táo" },
  { id: "banana", group: "food", name: "quả chuối" },
  { id: "egg", group: "food", name: "quả trứng" },
  { id: "fish", group: "animals", name: "con cá" },
  { id: "cat", group: "animals", name: "con mèo" },
  { id: "duck", group: "animals", name: "con vịt" },
  { id: "butterfly", group: "animals", name: "con bướm" },
  { id: "boat", group: "vehicles", name: "chiếc thuyền" },
  { id: "bus", group: "vehicles", name: "chiếc xe buýt" },
  { id: "plane", group: "vehicles", name: "chiếc máy bay" },
];

/** Mức medium: vật có thuộc tính. Mỗi màu đi kèm một hoa văn riêng trong hình. */
export const paintedShapes = [
  { id: "ball", name: "quả bóng" },
  { id: "fish", name: "con cá" },
  { id: "butterfly", name: "con bướm" },
];
export const paints = [
  { id: "red", name: "màu đỏ" },
  { id: "blue", name: "màu xanh dương" },
  { id: "yellow", name: "màu vàng" },
];
