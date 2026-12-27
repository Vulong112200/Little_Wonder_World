import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { armBackButton, onBackButton } from "./backButton";
import { backTarget, type Screen } from "./navigation";

let entries: unknown[];
let index: number;
const go = (step: number) => {
  index += step;
  if (index >= 0) window.dispatchEvent(new Event("popstate")); // index < 0: app đã đóng
};
const pressBack = () => go(-1);

beforeEach(() => {
  entries = [null];
  index = 0;
  vi.stubGlobal("window", new EventTarget());
  vi.stubGlobal("history", {
    get state() {
      return entries[index];
    },
    pushState(state: unknown) {
      entries = [...entries.slice(0, ++index), state];
    },
    forward: () => go(1),
  });
});
afterEach(() => vi.unstubAllGlobals());

function runApp(initial: Screen) {
  const app = { screen: initial };
  onBackButton(() => {
    const target = backTarget(app.screen);
    if (target) app.screen = target;
    return target !== null;
  });
  return app;
}

test("Back ở thế giới mở Tạm dừng, rồi về thế giới, không bao giờ thoát", () => {
  const app = runApp({ name: "start" });
  armBackButton();
  app.screen = { name: "world" };
  const seen = [1, 2, 3, 4].map(() => {
    pressBack();
    return app.screen.name;
  });
  expect(seen).toEqual(["pause", "world", "pause", "world"]);
  expect(index).toBe(1);
  expect(entries).toHaveLength(2);
});

test("Back ở màn Bắt đầu thoát app, kể cả sau khi reload còn chốt chặn cũ", () => {
  runApp({ name: "start" });
  pressBack();
  expect(index).toBe(-1);

  entries = [null, "back-guard"];
  index = 1;
  pressBack();
  expect(index).toBe(0);
  pressBack();
  expect(index).toBe(-1);
});

test("bấm Bắt đầu nhiều lần chỉ có một chốt chặn", () => {
  armBackButton();
  armBackButton();
  expect(entries).toHaveLength(2);
});

test("hủy đăng ký thì không còn nhận Back", () => {
  const handler = vi.fn(() => true);
  onBackButton(handler)();
  armBackButton();
  pressBack();
  expect(handler).not.toHaveBeenCalled();
});

test("Back ở lời mời và mini-game về đúng nơi mở", () => {
  const game = { name: "game", gameId: "g" } as const;
  expect(backTarget({ ...game, source: { from: "library" } })).toEqual({ name: "library" });
  expect(backTarget({ ...game, source: { from: "adventure", objectId: "x" } })).toEqual({ name: "world" });
});
