import { expect, test } from "vitest";
import type { Level, MiniGameResult, SaveData, Support } from "../contracts";
import { pickLevel } from "../learning";
import { createDefaultSave } from "../persistence";
import { applyResult, localDay, newSessionId } from "./sessionHost";

const GAME = "count-carrots";
const skills = ["math.count-1-5"];

function play(save: SaveData, support: Support, extra: Partial<MiniGameResult> = {}) {
  const level: Level = pickLevel(save, GAME);
  const result: MiniGameResult = { sessionId: newSessionId(), gameId: GAME, outcome: "completed", level, roundsCompleted: 3, support, ...extra };
  return applyResult(save, result, skills, "2026-12-27");
}
const playAll = (supports: Support[], save = createDefaultSave()) => supports.reduce((s, support) => play(s, support).save, save);

test("lần đầu xong: sticker, dấu ấn, tiến độ; chơi lại cùng mức không thêm sticker", () => {
  const first = play(createDefaultSave(), "none");
  expect(first.newStickerIds).toEqual(["count-carrots-intro"]);
  expect(first.save.world.flags).toEqual(["garden-basket-full"]);
  expect(first.save.games[GAME]!.completedByLevel).toEqual({ intro: 1, easy: 0, medium: 0, hard: 0 });
  const again = play(first.save, "none");
  expect(again.newStickerIds).toEqual([]);
  expect(again.save.world.flags).toEqual(["garden-basket-full"]);
  expect(again.save.rewards.stickerIds).toHaveLength(1);
});

test("báo cùng một phiên hai lần chỉ tính một lần", () => {
  const once = play(createDefaultSave(), "none", { sessionId: "same" }).save;
  expect(play(once, "none", { sessionId: "same" })).toEqual({ save: once, newStickerIds: [] });
});

test("lên mức sau 3 phiên liên tiếp tự làm; chuỗi bị ngắt thì đếm lại", () => {
  expect(pickLevel(playAll(["none", "none"]), GAME)).toBe("intro");
  expect(pickLevel(playAll(["none", "none", "none"]), GAME)).toBe("easy");
  expect(pickLevel(playAll(["none", "none", "some", "none", "none"]), GAME)).toBe("intro");
  expect(pickLevel(playAll(Array<Support>(12).fill("none")), GAME)).toBe("hard");
});

test("xuống mức sau 2 phiên cần làm mẫu, không xuống dưới intro", () => {
  const easy = playAll(["none", "none", "none"]);
  expect(pickLevel(playAll(["much"], easy), GAME)).toBe("easy");
  expect(pickLevel(playAll(["much", "much"], easy), GAME)).toBe("intro");
  expect(pickLevel(playAll(["much", "much", "much"]), GAME)).toBe("intro");
});

test("thoát giữa chừng: không mất gì, không đổi độ khó, chỉ ghi là đã thử", () => {
  const save = playAll(["none", "none"]);
  const exited = play(save, "much", { outcome: "exited" });
  expect(exited.newStickerIds).toEqual([]);
  expect(exited.save.games).toEqual(save.games);
  expect(exited.save.recentSessions[0]!.outcome).toBe("exited");
  expect(play(createDefaultSave(), "none", { outcome: "exited" }).save.learning).toEqual({ "math.count-1-5": "tried" });
});

test("trạng thái kỹ năng cần hai phiên tự làm và chỉ đi lên", () => {
  expect(playAll(["none"]).learning["math.count-1-5"]).toBe("completed-with-help");
  expect(playAll(["none", "none"]).learning["math.count-1-5"]).toBe("completed-independently");
  expect(playAll(["none", "none", "much"]).learning["math.count-1-5"]).toBe("completed-independently");
});

test("phụ huynh khóa mức thì dùng mức đó", () => {
  const save = createDefaultSave();
  save.settings.lockedLevel[GAME] = "medium";
  expect(pickLevel(save, GAME)).toBe("medium");
});

test("lịch sử giữ 20 phiên mới nhất", () => {
  expect(playAll(Array<Support>(25).fill("some")).recentSessions).toHaveLength(20);
  expect(localDay(new Date(2026, 0, 5))).toBe("2026-01-05");
});
