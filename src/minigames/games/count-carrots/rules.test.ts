import { expect, test } from "vitest";
import { createRounds, pick } from "./rules";

test("số lượt và phạm vi theo mức", () => {
  expect(createRounds("intro").map((r) => r.target).sort()).toEqual([1, 2, 3]);
  for (let i = 0; i < 50; i++) {
    for (const round of createRounds("easy")) {
      expect(round.target).toBeGreaterThanOrEqual(1);
      expect(round.target).toBeLessThanOrEqual(5);
      expect(round.field).toBe(round.target);
      expect(new Set(round.cards).size).toBe(2);
      expect(round.cards).toContain(round.target);
      round.cards!.forEach((n) => expect(n >= 1 && n <= 5).toBe(true));
    }
    const medium = createRounds("medium");
    expect(medium).toHaveLength(4);
    medium.forEach((r) => expect(r.field).toBeGreaterThan(r.target));
  }
});

test("chạm lại củ đã đếm không tăng số đếm", () => {
  expect(pick(pick([], 1), 1)).toEqual([1]);
  expect(pick([1], 2)).toEqual([1, 2]);
});
