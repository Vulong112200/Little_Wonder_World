import { expect, test } from "vitest";
import type { SaveData } from "../contracts";
import { createDefaultSave, type SaveStatus } from "../persistence";
import { createSaveStore } from "./saveStore";

function setup(status: SaveStatus) {
  const written: SaveData[] = [];
  let ok = true;
  const store = createSaveStore({
    load: async () => ({ save: createDefaultSave(), status }),
    save: async (data) => ok && written.push(data) > 0,
    reset: async () => ok,
  });
  return { store, written, setOk: (value: boolean) => (ok = value) };
}
const visit = (save: SaveData): SaveData => ({ ...save, world: { ...save.world, lastAreaId: "a" } });

test("đổi là thấy ngay và được ghi; không đổi thì không ghi", async () => {
  const { store, written } = setup("ok");
  await store.load();
  store.update(visit);
  store.update((save) => save);
  expect(store.getState().save.world.lastAreaId).toBe("a");
  expect(written).toHaveLength(1);
});

test("ghi lỗi thì vẫn chơi tiếp, báo lỗi, rồi tự hết khi ghi lại được", async () => {
  const { store, setOk } = setup("ok");
  await store.load();
  setOk(false);
  store.update(visit);
  await Promise.resolve();
  await Promise.resolve();
  expect(store.getState()).toMatchObject({ lastWriteFailed: true, save: { world: { lastAreaId: "a" } } });
  setOk(true);
  store.update((save) => ({ ...save }));
  await Promise.resolve();
  await Promise.resolve();
  expect(store.getState().lastWriteFailed).toBe(false);
});

test("save của app mới hơn: chơi trong bộ nhớ, không ghi", async () => {
  const { store, written } = setup("newer");
  await store.load();
  store.update(visit);
  expect(store.getState().save.world.lastAreaId).toBe("a");
  expect(written).toHaveLength(0);
});

test("dùng bản dự phòng thì ghi lại bản chính ngay", async () => {
  const { store, written } = setup("restored");
  await store.load();
  expect(written).toHaveLength(1);
});

test("reset về lần đầu, kể cả cài đặt", async () => {
  const { store } = setup("ok");
  await store.load();
  store.update((save) => ({ ...visit(save), settings: { ...save.settings, reducedMotion: true } }));
  await store.reset();
  expect(store.getState().save).toEqual(createDefaultSave());
});
