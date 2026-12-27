/** Câu đọc của mini-game. Câu có số hoặc tên vật được ghép từ dữ liệu để không sót. Chờ rà soát (Q-06). */
const NUMBERS = ["một", "hai", "ba", "bốn", "năm", "sáu", "bảy"];

const counting = Object.fromEntries(
  NUMBERS.flatMap((word, i) => [
    [`count.${i + 1}`, word[0]!.toUpperCase() + word.slice(1) + "!"],
    [`carrots.done.${i + 1}`, `Mình đếm đủ ${word} củ cà rốt!`],
    [`carrots.take.${i + 1}`, `Lấy cho bác ${word} củ cà rốt nhé!`],
  ]),
);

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
};
