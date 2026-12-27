import { expect, test } from "vitest";
import { textOf } from "../../../content";
import { LEVELS, type Level } from "../../../contracts";
import { createRounds, pick, promptOf, type PickRound } from "./rules";

const picks = (level: Level) => createRounds(level) as PickRound[];

test("số lượt và phạm vi theo mức", () => {
  expect(picks("intro").map((r) => r.target).sort()).toEqual([1, 2, 3]);
  for (let i = 0; i < 50; i++) {
    for (const round of picks("easy")) {
      expect(round.target).toBeGreaterThanOrEqual(1);
      expect(round.target).toBeLessThanOrEqual(5);
      expect(round.field).toBe(round.target);
      expect(new Set(round.cards).size).toBe(2);
      expect(round.cards).toContain(round.target);
      round.cards!.forEach((n) => expect(n >= 1 && n <= 5).toBe(true));
    }
    const medium = picks("medium");
    expect(medium).toHaveLength(4);
    medium.forEach((r) => expect(r.field).toBeGreaterThan(r.target));
  }
});

test("mức khó: đếm 6-10, so sánh, thêm, bớt; đáp án luôn đúng và nằm trong thẻ", () => {
  for (let i = 0; i < 200; i++) {
    const rounds = createRounds("hard");
    expect(rounds.map(({ kind }) => kind)).toEqual(["count", "more", "add", "fewer", "left"]);
    for (const round of rounds) {
      if ("groups" in round) {
        const [a, b] = round.groups;
        expect(Math.abs(a - b)).toBeGreaterThanOrEqual(2); // nhìn là thấy khác
        expect(round.answer).toBe(round.kind === "more" ? Math.max(a, b) : Math.min(a, b));
        continue;
      }
      const expected = { count: round.target, take: round.target, add: round.start + round.target, left: round.field - round.target };
      expect(round.answer).toBe(expected[round.kind]);
      expect(new Set(round.cards).size).toBe(3);
      expect(round.cards).toContain(round.answer);
      round.cards!.forEach((n) => expect(n >= 1 && n <= 10).toBe(true));
    }
  }
});

test("mọi lượt đều có câu đọc", () => {
  for (const level of LEVELS) for (let i = 0; i < 50; i++) for (const round of createRounds(level)) {
    promptOf(round).forEach((id) => expect(textOf(id), id).not.toBe(""));
  }
});

test("chạm lại củ đã đếm không tăng số đếm", () => {
  expect(pick(pick([], 1), 1)).toEqual([1]);
  expect(pick([1], 2)).toEqual([1, 2]);
});
