import { expect, test } from "vitest";
import type { SaveData } from "../contracts";
import { createDefaultSave, parseSave } from "./save";
import { createSaveStorage, type SaveSlots } from "./storage";

function memorySlots(current?: unknown, backup?: unknown) {
  const data = { current, backup };
  let failing = false;
  const writes: SaveData[] = [];
  const slots: SaveSlots = {
    read: async () => ({ ...data }),
    write: async (save, keep) => {
      await Promise.resolve();
      if (failing) throw new Error("hết chỗ");
      if (keep(data.current)) data.backup = data.current;
      data.current = save;
      writes.push(save);
    },
    clear: async () => {
      data.current = data.backup = undefined;
    },
  };
  return { data, slots, writes, fail: (on: boolean) => (failing = on) };
}

const withFlag = (flag: string): SaveData => {
  const save = createDefaultSave();
  return { ...save, world: { ...save.world, flags: [flag] } };
};

test("save hợp lệ đọc lại y nguyên, giữ ID lạ", () => {
  const save = withFlag("khu-da-bi-xoa");
  save.games["trò-cũ"] = {
    completedByLevel: { intro: 1, easy: 0, medium: 0, hard: 0 }, currentLevel: "easy", streakUnaided: 0, streakMuchHelp: 1,
  };
  expect(parseSave(save)).toEqual({ status: "ok", save });
});

test.each([
  ["rỗng", undefined],
  ["không phải object", "abc"],
  ["thiếu world", { ...createDefaultSave(), world: undefined }],
  ["flags sai kiểu", { ...createDefaultSave(), world: { ...createDefaultSave().world, flags: [1] } }],
  ["games hỏng", { ...createDefaultSave(), games: { a: { currentLevel: "easy" } } }],
  ["thiếu bước migrate", { ...createDefaultSave(), schemaVersion: 0 }],
])("save hỏng bị từ chối: %s", (_name, raw) => {
  expect(parseSave(raw).status).toBe("invalid");
});

test("cài đặt hỏng về mặc định, không bỏ cả save", () => {
  const raw = {
    ...withFlag("a"),
    settings: { volume: { voice: 9, music: 0.5 }, breakReminderMinutes: -1, lockedLevel: { x: "expert", y: "easy" } },
    recentSessions: ["rác", { sessionId: "1", gameId: "g", day: "2026-12-27", outcome: "completed" }],
  };
  const parsed = parseSave(raw);
  if (parsed.status !== "ok") throw new Error(parsed.status);
  expect(parsed.save.world.flags).toEqual(["a"]);
  expect(parsed.save.settings).toEqual({
    ...createDefaultSave().settings,
    volume: { voice: 1, music: 0.5, sfx: 0.6 },
    lockedLevel: { y: "easy" },
  });
  expect(parsed.save.recentSessions).toHaveLength(1);
});

test("save version 1 lên version 2: giữ nguyên mọi tiến độ, chỉ thêm mức hard", () => {
  const { settings } = createDefaultSave();
  const v1 = {
    schemaVersion: 1, updatedAt: "2026-12-27T06:07:02.189Z", settings: { ...settings, lockedLevel: { "find-objects": "medium" } },
    world: { lastAreaId: "carrot-garden", visitedAreaIds: ["home-yard", "carrot-garden"], discoveredObjectIds: ["pond-frog"], flags: ["garden-basket-full"] },
    games: { "count-carrots": { completedByLevel: { intro: 3, easy: 1, medium: 0 }, currentLevel: "easy", streakUnaided: 1, streakMuchHelp: 0 } },
    learning: { "math.count-1-5": "completed-independently" },
    rewards: { stickerIds: ["find-frog", "count-carrots-intro"] },
    recentSessions: [{ sessionId: "a", gameId: "count-carrots", day: "2026-12-27", outcome: "completed" }],
  };
  expect(parseSave(v1)).toEqual({
    status: "ok",
    save: {
      ...v1, schemaVersion: 2,
      games: { "count-carrots": { ...v1.games["count-carrots"], completedByLevel: { intro: 3, easy: 1, medium: 0, hard: 0 } } },
    },
  });
  expect(parseSave({ ...v1, games: { x: 1 } }).status).toBe("invalid");
});

test("migrate chạy từng bước, không sửa bản gốc; bước lỗi coi như hỏng", () => {
  const raw = { ...withFlag("a"), schemaVersion: 1 };
  const steps = {
    1: (save: Record<string, unknown>) => ({ ...save, world: { ...(save.world as object), lastAreaId: "v2" } }),
    2: (save: Record<string, unknown>) => ({ ...save, updatedAt: "v3" }),
  };
  expect(parseSave(raw, steps, 3)).toMatchObject({
    status: "ok", save: { schemaVersion: 3, updatedAt: "v3", world: { lastAreaId: "v2", flags: ["a"] } },
  });
  expect(raw.world.lastAreaId).toBe("");
  expect(parseSave(raw, { 1: () => { throw new Error(); } }, 2).status).toBe("invalid");
});

test("current hỏng thì dùng backup, và lần ghi sau không đè backup bằng bản hỏng", async () => {
  const { slots, data } = memorySlots({ rác: true }, withFlag("cũ"));
  const storage = createSaveStorage(slots);
  const loaded = await storage.load();
  expect(loaded).toMatchObject({ status: "restored", save: { world: { flags: ["cũ"] } } });
  await storage.save(withFlag("mới"));
  expect(data).toMatchObject({ current: { world: { flags: ["mới"] } }, backup: { world: { flags: ["cũ"] } } });
});

test("trạng thái khi chưa có gì, khi mất cả hai, khi không mở được", async () => {
  expect((await createSaveStorage(memorySlots().slots).load()).status).toBe("new");
  expect((await createSaveStorage(memorySlots(1, 2).slots).load()).status).toBe("lost");
  const stuck = { ...memorySlots().slots, read: () => new Promise<never>(() => {}) };
  const storage = createSaveStorage(stuck, 5);
  expect((await storage.load()).status).toBe("unavailable");
  expect(await storage.save(createDefaultSave())).toBe(false);
});

test("save của app mới hơn không bị ghi đè", async () => {
  const newer = { ...createDefaultSave(), schemaVersion: 99 };
  const { slots, data } = memorySlots(newer);
  const storage = createSaveStorage(slots);
  expect((await storage.load()).status).toBe("newer");
  expect(await storage.save(withFlag("a"))).toBe(false);
  expect(data.current).toBe(newer);
});

test("ghi dồn dập chỉ giữ bản mới nhất; lỗi thì lần sau ghi lại được", async () => {
  const { slots, writes, fail } = memorySlots();
  const storage = createSaveStorage(slots);
  await storage.load();
  await Promise.all(["1", "2", "3"].map((flag) => storage.save(withFlag(flag))));
  expect(writes.map((save) => save.world.flags[0])).toEqual(["3"]);
  fail(true);
  expect(await storage.save(withFlag("4"))).toBe(false);
  fail(false);
  expect(await storage.save(withFlag("5"))).toBe(true);
});

test("reset xóa cả hai bản và bỏ lần ghi đang chờ", async () => {
  const { slots, data } = memorySlots(withFlag("a"), withFlag("b"));
  const storage = createSaveStorage(slots);
  await storage.load();
  void storage.save(withFlag("c"));
  await storage.reset();
  expect(data).toEqual({ current: undefined, backup: undefined });

  void storage.save(withFlag("d"));
  void storage.reset();
  await storage.save(withFlag("e"));
  expect(data).toMatchObject({ current: { world: { flags: ["e"] } }, backup: undefined });
});
