import type { SaveSlots } from "./storage";

const DB = "little-wonder-world";
const STORE = "save";

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/** Chạy `work` trong một transaction; chỉ xong khi transaction đã commit. */
async function transact<T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => () => T): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const result = work(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(result());
      tx.onabort = tx.onerror = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export const indexedDbSlots: SaveSlots = {
  read: () =>
    transact("readonly", (store) => {
      const current = store.get("current");
      const backup = store.get("backup");
      return () => ({ current: current.result as unknown, backup: backup.result as unknown });
    }),
  write: (save, keep) =>
    transact("readwrite", (store) => {
      const current = store.get("current");
      current.onsuccess = () => {
        if (keep(current.result)) store.put(current.result, "backup");
        store.put(save, "current");
      };
      return () => undefined;
    }),
  clear: () =>
    transact("readwrite", (store) => {
      store.clear();
      return () => undefined;
    }),
};
