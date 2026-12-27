import { expect, test } from "vitest";
import type { AreaDefinition, Point, WorldObject } from "../../contracts";
import { contains, isConvex, nearestInside } from "./geometry";
import { pickHint } from "./hints";
import { createMove, positionAt } from "./movement";
import { enterWorld, settle, step, type WorldIntent, type WorldState } from "./world";

const square: Point[] = [{ x: 0, y: 0 }, { x: 1000, y: 0 }, { x: 1000, y: 500 }, { x: 0, y: 500 }];

test("kiểm tra đa giác lồi", () => {
  expect(isConvex(square)).toBe(true);
  expect(isConvex([...square].reverse())).toBe(true);
  expect(isConvex([{ x: 0, y: 0 }, { x: 1000, y: 0 }, { x: 200, y: 100 }, { x: 0, y: 500 }])).toBe(false);
  expect(isConvex(square.slice(0, 2))).toBe(false);
  const star = [0, 2, 4, 1, 3].map((i) => ({ x: Math.cos(i * 1.2566), y: Math.sin(i * 1.2566) }));
  expect(isConvex(star)).toBe(false);
});

test("điểm ngoài vùng về điểm gần nhất trên biên", () => {
  expect(nearestInside(square, { x: 300, y: 200 })).toEqual({ x: 300, y: 200 });
  expect(nearestInside(square, { x: 300, y: -90 })).toEqual({ x: 300, y: 0 });
  expect(nearestInside(square, { x: 2000, y: 900 })).toEqual({ x: 1000, y: 500 });
  expect(contains(square, { x: 1000.5, y: 10 })).toBe(false);
});

test("vị trí theo thời gian không vượt quá hai đầu", () => {
  const move = createMove(1, { x: 0, y: 0 }, { x: 850, y: 0 }, 100);
  expect(move.durationMs).toBe(1000);
  expect([0, 600, 9999].map((now) => positionAt(move, now).x)).toEqual([0, 425, 850]);
});

const base = { labelId: "", assetId: "", hitSize: { w: 128, h: 128 } };
const at = (x: number) => ({ position: { x, y: 0 }, standAt: { x, y: 100 } });
const objects: WorldObject[] = [
  { ...base, ...at(200), id: "pot", kind: "prop", reactions: [{ animation: "bloom" }, { animation: "wobble" }] },
  { ...base, ...at(400), id: "game", kind: "activity", gameId: "count", invitationLineId: "", completedFlag: "done" },
  { ...base, ...at(600), id: "bear", kind: "npc", characterId: "bear", lineIds: ["a", "b"], activityObjectId: "game", after: { flag: "done", lineIds: ["c"] } },
  { ...base, ...at(800), id: "exit", kind: "exit", toAreaId: "other", arriveAt: { x: 5, y: 5 } },
];
const area: AreaDefinition = {
  id: "yard", titleId: "", backgroundAssetId: "", walkArea: square, spawn: { x: 0, y: 100 }, objects, hints: [], marks: [],
};

function play(flags: string[] = []) {
  let state: WorldState = enterWorld(area);
  let now = 0;
  const send = (intent: WorldIntent) => {
    const result = step(state, intent, { area, flags, now });
    state = result.state;
    return result.effects;
  };
  return {
    get state() { return state; },
    wait: (ms: number) => (now += ms),
    send,
    tap: (objectId: string) => send({ type: "tapObject", objectId }),
    arrive: () => send({ type: "arrived", moveId: state.move!.id }),
    visit(objectId: string) {
      const effects = send({ type: "tapObject", objectId });
      return state.move ? send({ type: "arrived", moveId: state.move.id }) : effects;
    },
  };
}

test("chạm đất: đi tới, ngoài vùng thì tới mép; tới nơi không có gì xảy ra", () => {
  const world = play();
  expect(world.send({ type: "tapGround", at: { x: 500, y: 9999 } })).toEqual([]);
  expect(world.arrive()).toEqual([]);
  expect(world.state).toMatchObject({ position: { x: 500, y: 500 }, move: null });
});

test("đổi hướng giữa đường: đi từ vị trí hiện tại, chỉ vật sau được mở", () => {
  const world = play();
  world.tap("game");
  const oldMove = world.state.move!;
  world.wait(oldMove.durationMs / 2);
  world.tap("bear");
  expect(world.state.move).toMatchObject({ from: { x: 200, y: 100 }, to: { x: 600, y: 100 } });
  expect(world.arrive()).toMatchObject([{ type: "npcSpoke", objectId: "bear" }]);
});

test("sự kiện tới nơi của lượt đi cũ bị bỏ qua", () => {
  const world = play();
  world.tap("game");
  const oldId = world.state.move!.id;
  world.wait(100);
  world.tap("bear");
  expect(world.send({ type: "arrived", moveId: oldId })).toEqual([]);
  expect(world.arrive()).toMatchObject([{ type: "npcSpoke", lineId: "a" }]);
});

test("chạm lại vật đang đi tới: nhanh hơn và chỉ mở một lần", () => {
  const world = play();
  world.tap("game");
  const slow = world.state.move!.durationMs;
  world.tap("game");
  expect(world.state.move!.durationMs).toBeCloseTo(slow / 2);
  expect(world.arrive()).toEqual([{ type: "activityOffered", objectId: "game", gameId: "count" }]);
  expect(world.send({ type: "arrived", moveId: world.state.lastMoveId })).toEqual([]);
});

test("phản ứng và câu thoại thay phiên theo thứ tự; dấu ấn đổi câu thoại", () => {
  const world = play();
  const reactions = [1, 2, 3].map(() => world.visit("pot")[0]);
  expect(reactions.map((e) => e?.type === "objectReacted" && e.reaction.animation)).toEqual(["bloom", "wobble", "bloom"]);
  expect([1, 2, 3].map(() => world.visit("bear")[0])).toMatchObject([{ lineId: "a" }, { lineId: "b" }, { lineId: "a" }]);
  expect(play(["done"]).visit("bear")).toMatchObject([{ lineId: "c", activityObjectId: "game" }]);
});

test("lối đi chuyển khu tới đúng chỗ", () => {
  const world = play();
  expect(world.visit("exit")).toEqual([{ type: "areaEntered", areaId: "other" }]);
  expect(world.state).toMatchObject({ areaId: "other", position: { x: 5, y: 5 }, move: null });
});

test("xuống nền giữa đường: đứng ở đích, không tự mở hoạt động", () => {
  const world = play();
  world.tap("game");
  expect(settle(world.state)).toMatchObject({ position: { x: 400, y: 100 }, move: null, pendingObjectId: null });
});

test("gợi ý bỏ qua khu đã ghé và trò đã xong, hết thì im lặng", () => {
  const hinted = { ...area, hints: [{ lineId: "x", targetObjectId: "exit" }, { lineId: "g", targetObjectId: "game" }] };
  expect(pickHint(hinted, [], [])?.lineId).toBe("x");
  expect(pickHint(hinted, [], ["other"])?.lineId).toBe("g");
  expect(pickHint(hinted, ["done"], ["other"])).toBeUndefined();
});
