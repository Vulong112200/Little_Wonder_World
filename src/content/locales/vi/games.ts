import { animalHomes, animals, foods } from "../../minigames/animal-homes";
import { artColors, artPictures } from "../../minigames/art-corner";
import { findItems, paintedShapes, paints, roomPlaces } from "../../minigames/find-objects";
import { puzzlePictures, puzzleShapes } from "../../minigames/jigsaw-puzzle";

/** Câu đọc của mini-game. Câu có số hoặc tên vật được ghép từ dữ liệu để không sót. Chờ rà soát (Q-06). */
const NUMBERS = ["một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"];

const counting = Object.fromEntries(
  NUMBERS.flatMap((word, i) => [
    [`count.${i + 1}`, word[0]!.toUpperCase() + word.slice(1) + "!"],
    [`carrots.done.${i + 1}`, `Mình đếm đủ ${word} củ cà rốt!`],
    [`carrots.take.${i + 1}`, `Lấy cho bác ${word} củ cà rốt nhé!`],
    [`carrots.have.${i + 1}`, `Ở đây có ${word} củ cà rốt.`],
    [`carrots.add.${i + 1}`, `Mình nhổ thêm ${word} củ nữa nhé!`],
    [`carrots.give.${i + 1}`, `Con cho bác ${word} củ nhé!`],
    [`carrots.left.${i + 1}`, `Đúng rồi, còn lại ${word} củ!`],
    [`carrots.group.${i + 1}`, `${word[0]!.toUpperCase() + word.slice(1)} củ cà rốt`],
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

const places = Object.fromEntries(roomPlaces.flatMap(({ id, name }) => [
  [`find.place.${id}`, name],
  [`find.where.${id}`, `Con nhìn ${name} nhé.`],
  [`find.here.${id}`, `Nó ${name}.`],
]));

const homes = Object.fromEntries([
  ...[...animalHomes, ...foods].flatMap(({ id, name }) => [
    [`homes.place.${id}`, capital(name)],
    [`homes.wrong.${id}`, `Đây là ${name}.`],
  ]),
  ...animals.flatMap(({ id, name, needs, homes: places, likes, eats }) => [
    [`homes.animal.${id}`, capital(name)],
    [`homes.needs.${id}`, needs],
    [`homes.ask.${id}`, `${capital(name)} sống ở đâu nhỉ?`],
    ...(likes ? [[`homes.likes.${id}`, likes], [`homes.eat.${id}`, `${capital(name)} thích ăn gì nhỉ?`]] : []),
    ...Object.entries({ ...places, ...eats }).map(([home, line]) => [`homes.right.${id}.${home}`, line]),
  ]),
]);

const puzzles = Object.fromEntries([
  ...puzzleShapes.flatMap(({ id, name }) => [
    [`puzzle.name.${id}`, capital(name)],
    [`puzzle.right.${id}`, `${capital(name)}! Vừa khít rồi!`],
    [`puzzle.wrong.${id}`, `Chỗ này là ${name}. Mình thử chỗ khác nhé.`],
    [`puzzle.next.${id}`, `Đúng rồi, tiếp theo là ${name}!`],
  ]),
  ...puzzlePictures.flatMap(({ id, name }) => [
    [`puzzle.name.${id}`, capital(name)],
    [`puzzle.done.${id}`, `Mình ghép được ${name} rồi. Đẹp quá!`],
  ]),
]);

const art = Object.fromEntries([
  ...artColors.map(({ id, name }) => [`art.color.${id}`, `${capital(name)}!`]),
  ...artPictures.map(({ id, name }) => [`art.picture.${id}`, `${capital(name)}!`]),
]);

export const gameText: Record<string, string> = {
  "game.count-carrots": "Đếm cà rốt",
  "carrots.instruction": "Mình cùng nhổ cà rốt nhé!",
  "carrots.pick": "Chạm vào từng củ cà rốt nào!",
  "carrots.how-many": "Có mấy củ cà rốt nhỉ?",
  "carrots.how-many-left": "Còn lại mấy củ nhỉ?",
  "carrots.more": "Bên nào nhiều cà rốt hơn?",
  "carrots.fewer": "Bên nào ít cà rốt hơn?",
  "carrots.more-right": "Đúng rồi, bên này nhiều hơn!",
  "carrots.fewer-right": "Đúng rồi, bên này ít hơn!",
  "carrots.compare-again": "Mình đếm thử từng bên nhé.",
  "carrots.recount": "Cùng đếm lại từng củ nào.",
  "carrots.carrot": "Củ cà rốt",
  "carrots.in-basket": "Củ cà rốt trong giỏ",
  "carrots.basket": "Giỏ cà rốt",
  ...counting,

  "game.find-objects": "Tìm đồ vật",
  "find.instruction": "Con nghe kỹ nhé!",
  ...finding,
  ...places,

  "game.jigsaw-puzzle": "Ghép hình",
  "puzzle.instruction": "Mình cùng ghép hình nhé!",
  "puzzle.ask": "Hình này vừa với chỗ nào nhỉ?",
  "puzzle.pattern": "Hình nào đến tiếp theo nhỉ?",
  "puzzle.pattern-again": "Mình đọc lại từ đầu nhé.",
  "puzzle.right": "Vừa khít rồi!",
  "puzzle.wrong": "Mình thử chỗ khác nhé.",
  "puzzle.done": "Mình đặt đủ các hình rồi. Giỏi quá!",
  ...puzzles,
  "puzzle.piece": "Mảnh ghép",
  "puzzle.slot": "Chỗ trống",

  "game.animal-homes": "Nhà của động vật",
  "homes.instruction": "Mình đưa các bạn về nhà nhé!",
  "homes.feed": "Mình mời các bạn ăn nhé!",
  ...homes,

  "game.art-corner": "Góc tô màu",
  "art.instruction": "Mình cùng tô màu nhé!",
  "art.choose": "Con thích bức tranh nào?",
  "art.paint": "Con chọn màu, rồi chạm vào tranh nhé!",
  "art.done": "Đây là bức tranh của con!",
  "art.colors": "Mình cùng đọc tên màu nào.",
  "art.palette": "Bảng màu",
  "art.rainbow": "Cầu vồng",
  ...art,
};
