import type { MiniGameInfo } from "../../contracts";

export const findObjectsInfo: MiniGameInfo = {
  id: "find-objects",
  titleId: "game.find-objects",
  skillArea: "vietnamese",
  skillIds: {
    intro: ["vi.vocab-objects"],
    easy: ["vi.vocab-objects"],
    medium: ["vi.vocab-objects", "vi.listen-follow"],
    hard: ["vi.vocab-objects", "vi.listen-follow", "vi.position-words"],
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
  { id: "chair", group: "things", name: "cái ghế" },
  { id: "table", group: "things", name: "cái bàn" },
  { id: "drum", group: "things", name: "cái trống" },
  { id: "shirt", group: "things", name: "cái áo" },
  { id: "carrot", group: "food", name: "củ cà rốt" },
  { id: "apple", group: "food", name: "quả táo" },
  { id: "banana", group: "food", name: "quả chuối" },
  { id: "egg", group: "food", name: "quả trứng" },
  { id: "orange", group: "food", name: "quả cam" },
  { id: "watermelon", group: "food", name: "quả dưa hấu" },
  { id: "fish", group: "animals", name: "con cá" },
  { id: "cat", group: "animals", name: "con mèo" },
  { id: "duck", group: "animals", name: "con vịt" },
  { id: "butterfly", group: "animals", name: "con bướm" },
  { id: "bee", group: "animals", name: "con ong" },
  { id: "bird", group: "animals", name: "con chim" },
  { id: "chicken", group: "animals", name: "con gà" },
  { id: "cow", group: "animals", name: "con bò" },
  { id: "dog", group: "animals", name: "con chó" },
  { id: "frog", group: "animals", name: "con ếch" },
  { id: "squirrel", group: "animals", name: "con sóc" },
  { id: "turtle", group: "animals", name: "con rùa" },
  { id: "sun", group: "nature", name: "mặt trời" },
  { id: "star", group: "nature", name: "ngôi sao" },
  { id: "cloud", group: "nature", name: "đám mây" },
  { id: "tree", group: "nature", name: "cái cây" },
  { id: "flower", group: "nature", name: "bông hoa" },
  { id: "boat", group: "vehicles", name: "chiếc thuyền" },
  { id: "bus", group: "vehicles", name: "chiếc xe buýt" },
  { id: "plane", group: "vehicles", name: "chiếc máy bay" },
];

/** Mức hard: đồ để trong phòng của Cô Vịt. Hình phòng `duck-room` 800 x 500; `x`, `y` là tâm chỗ để đồ. */
export const roomPlaces = [
  { id: "on-table", x: 220, y: 190, name: "ở trên cái bàn" },
  { id: "under-table", x: 220, y: 390, name: "ở dưới cái bàn" },
  { id: "in-box", x: 530, y: 390, name: "ở trong cái hộp" },
  { id: "beside-box", x: 706, y: 390, name: "ở bên cạnh cái hộp" },
];
export const roomItems = ["ball", "book", "clock", "drum", "apple", "egg"];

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
