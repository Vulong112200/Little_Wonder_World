import { animalHomes, animals } from "../../minigames/animal-homes";
import { findItems, paintedShapes, paints } from "../../minigames/find-objects";

/** Câu đọc của mini-game. Câu có số hoặc tên vật được ghép từ dữ liệu để không sót. Chờ rà soát (Q-06). */
const NUMBERS = ["một", "hai", "ba", "bốn", "năm", "sáu", "bảy"];

const counting = Object.fromEntries(
  NUMBERS.flatMap((word, i) => [
    [`count.${i + 1}`, word[0]!.toUpperCase() + word.slice(1) + "!"],
    [`carrots.done.${i + 1}`, `Mình đếm đủ ${word} củ cà rốt!`],
    [`carrots.take.${i + 1}`, `Lấy cho bác ${word} củ cà rốt nhé!`],
  ]),
);

const capital = (words: string) => words[0]!.toUpperCase() + words.slice(1);

const finding = Object.fromEntries(
  [
    ...findItems,
    ...paintedShapes.flatMap((shape) => paints.map((paint) => ({ id: `${shape.id}-${paint.id}`, name: `${shape.name} ${paint.name}` }))),
  ].flatMap(({ id, name }) => [
    [`find.name.${id}`, capital(name)],
    [`find.ask.${id}`, `Con tìm giúp cô ${name} nhé!`],
    [`find.right.${id}`, `Đúng là ${name} rồi!`],
    [`find.this.${id}`, `Đây là ${name}.`],
    [`find.again.${id}`, `Mình tìm ${name} nhé.`],
  ]),
);

const homes = Object.fromEntries([
  ...animalHomes.flatMap(({ id, name }) => [
    [`homes.place.${id}`, capital(name)],
    [`homes.wrong.${id}`, `Đây là ${name}. Mình thử chỗ khác nhé.`],
  ]),
  ...animals.flatMap(({ id, name, homes: places }) => [
    [`homes.animal.${id}`, capital(name)],
    [`homes.ask.${id}`, `${capital(name)} sống ở đâu nhỉ?`],
    ...Object.entries(places).map(([home, line]) => [`homes.right.${id}.${home}`, line]),
  ]),
]);

export const gameText: Record<string, string> = {
  "game.count-carrots": "Đếm cà rốt",
  "carrots.instruction": "Mình cùng nhổ cà rốt nhé. Chạm vào từng củ nào!",
  "carrots.pick": "Chạm vào từng củ cà rốt nào!",
  "carrots.how-many": "Có mấy củ cà rốt nhỉ?",
  "carrots.recount": "Cùng đếm lại từng củ nào.",
  "carrots.carrot": "Củ cà rốt",
  "carrots.in-basket": "Củ cà rốt trong giỏ",
  "carrots.basket": "Giỏ cà rốt",
  ...counting,

  "game.find-objects": "Tìm đồ vật",
  "find.instruction": "Con nghe tên rồi chạm vào đồ vật nhé!",
  ...finding,

  "game.jigsaw-puzzle": "Ghép hình",
  "puzzle.instruction": "Chạm vào mảnh ghép, rồi chạm vào chỗ trống nhé!",
  "puzzle.ask": "Hình này vừa với chỗ nào nhỉ?",
  "puzzle.right": "Vừa khít rồi!",
  "puzzle.wrong": "Mình thử chỗ khác nhé.",
  "puzzle.done": "Mình ghép xong rồi. Đẹp quá!",
  "puzzle.piece": "Mảnh ghép",
  "puzzle.slot": "Chỗ trống",

  "game.animal-homes": "Nhà của động vật",
  "homes.instruction": "Mình đưa các bạn về nhà nhé!",
  ...homes,
};
