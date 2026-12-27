import type { Support } from "../../contracts";

/** Thang hỗ trợ: đọc lại -> làm nổi bật -> làm mẫu (docs/10 §2). */
export const supportFor = (misses: number): Support => (misses >= 3 ? "much" : misses === 2 ? "some" : "none");

/** Xáo trộn, không sửa mảng gốc. `random` truyền vào để test được. */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}
