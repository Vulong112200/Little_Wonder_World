import type { Support } from "../../contracts";

/** Gợi ý đang hiện cho bé: đọc lại -> làm nổi bật -> làm mẫu (docs/10 §2). */
export const helpFor = (misses: number): Support => (misses >= 3 ? "much" : misses === 2 ? "some" : "none");

/**
 * Mức hỗ trợ ghi lại cho lượt này. Khác với gợi ý đang hiện: chưa đúng một lần đã là chưa tự làm được,
 * vì với hai lựa chọn thì chạm đoán cũng chỉ sai tối đa một lần. `help` là gợi ý hiện do bé dừng lâu.
 */
export const supportFor = (misses: number, help: Support = "none"): Support =>
  misses >= 3 ? "much" : misses > 0 || help !== "none" ? "some" : "none";

/** Xáo trộn, không sửa mảng gốc. `random` truyền vào để test được. */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}
