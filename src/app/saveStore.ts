import type { SaveData } from "../contracts";
import { createDefaultSave, type SaveStatus, type SaveStorage } from "../persistence";

export interface SaveState {
  save: SaveData;
  /** "loading" cho tới khi đọc xong. */
  status: SaveStatus | "loading";
  lastWriteFailed: boolean;
}

/** Nơi duy nhất giữ SaveData. Đổi là thấy ngay; ghi xuống máy chạy sau, không chặn UI. */
export function createSaveStore(storage: SaveStorage) {
  let state: SaveState = { save: createDefaultSave(), status: "loading", lastWriteFailed: false };
  const listeners = new Set<() => void>();
  const set = (next: Partial<SaveState>) => {
    state = { ...state, ...next };
    listeners.forEach((listener) => listener());
  };

  return {
    getState: () => state,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    async load() {
      set(await storage.load());
    },
    update(change: (save: SaveData) => SaveData) {
      const save = change(state.save);
      if (save === state.save) return;
      set({ save });
      if (state.status === "newer" || state.status === "unavailable") return;
      void storage.save(save).then((ok) => {
        if (ok === state.lastWriteFailed) set({ lastWriteFailed: !ok });
      });
    },
    async reset() {
      const cleared = await storage.reset();
      set({ save: createDefaultSave(), ...(cleared ? { status: "new", lastWriteFailed: false } : { lastWriteFailed: true }) });
    },
  };
}
