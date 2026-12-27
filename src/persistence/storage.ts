import type { SaveData } from "../contracts";
import { createDefaultSave, parseSave } from "./save";

/** Hai ô lưu. Bản thật là IndexedDB, bản test nằm trong bộ nhớ. */
export interface SaveSlots {
  read(): Promise<{ current: unknown; backup: unknown }>;
  /** Phải là một transaction: chép current sang backup nếu `keep(current)`, rồi ghi current. */
  write(save: SaveData, keep: (current: unknown) => boolean): Promise<void>;
  clear(): Promise<void>;
}

/**
 * - `ok`, `new`: bình thường. `restored`: dùng bản dự phòng. `lost`: cả hai bản đều hỏng, đã tạo mới.
 * - `newer`: save của app mới hơn; `unavailable`: không mở được bộ nhớ. Cả hai chỉ chơi tạm, không ghi.
 */
export type SaveStatus = "ok" | "new" | "restored" | "lost" | "newer" | "unavailable";

export interface SaveStorage {
  load(): Promise<{ save: SaveData; status: SaveStatus }>;
  /** Ghi tuần tự; gọi dồn dập thì chỉ ghi bản mới nhất. Trả về false nếu chưa ghi được. */
  save(data: SaveData): Promise<boolean>;
  reset(): Promise<boolean>;
}

const isUsable = (raw: unknown) => parseSave(raw).status === "ok";

export function createSaveStorage(slots: SaveSlots, loadTimeoutMs = 3000): SaveStorage {
  let writable = false;
  let waiting: { data: SaveData } | null = null; // lần ghi chưa bắt đầu
  let tail: Promise<boolean> = Promise.resolve(true);

  const enqueue = (work: () => Promise<void>) => {
    tail = tail.then(() => work()).then(() => true, () => false);
    return tail;
  };

  return {
    async load() {
      let raw;
      try {
        raw = await withTimeout(slots.read(), loadTimeoutMs);
      } catch {
        return { save: createDefaultSave(), status: "unavailable" };
      }
      const current = parseSave(raw.current);
      if (current.status === "newer") return { save: createDefaultSave(), status: "newer" };
      writable = true;
      if (current.status === "ok") return { save: current.save, status: "ok" };
      const backup = parseSave(raw.backup);
      if (backup.status === "ok") return { save: backup.save, status: "restored" };
      const empty = raw.current === undefined && raw.backup === undefined;
      return { save: createDefaultSave(), status: empty ? "new" : "lost" };
    },

    save(data) {
      if (!writable) return Promise.resolve(false);
      if (waiting) {
        waiting.data = data; // lần ghi đang chờ sẽ lấy bản này
        return tail;
      }
      const job = (waiting = { data });
      return enqueue(() => {
        if (waiting === job) waiting = null;
        return slots.write({ ...job.data, updatedAt: new Date().toISOString() }, isUsable);
      });
    },

    async reset() {
      waiting = null; // save() sau reset phải ghi sau khi xóa
      const cleared = await enqueue(() => slots.clear());
      if (cleared) writable = true;
      return cleared;
    },
  };
}

function withTimeout<T>(work: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout")), ms);
    work.then(resolve, reject).finally(() => clearTimeout(timer));
  });
}
