import { expect, test } from "vitest";
import { createBreakReminder } from "./breakReminder";

test("chỉ tính thời gian app đang mở; tắt nhắc thì không bao giờ tới hạn", () => {
  let now = 0;
  const reminder = createBreakReminder(() => now);
  now = 10 * 60_000;
  reminder.hide();
  now = 60 * 60_000;
  reminder.show();
  expect(reminder.isDue(15)).toBe(false);
  now += 5 * 60_000;
  expect(reminder.isDue(15)).toBe(true);
  expect(reminder.isDue(null)).toBe(false);
  reminder.restart();
  expect(reminder.isDue(15)).toBe(false);
});
