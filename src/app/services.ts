import { audio } from "../audio";
import { text } from "../content";
import type { DeviceStatus } from "../parent";
import { createSaveStorage, indexedDbSlots } from "../persistence";
import { createBreakReminder } from "./breakReminder";
import { createSaveStore } from "./saveStore";

export { audio };
export const saveStore = createSaveStore(createSaveStorage(indexedDbSlots));

export const breakReminder = createBreakReminder(() => Date.now());

/** Đang chạy trong app Android (android/): mọi file nằm sẵn trong máy. */
export const isPackaged = () => location.hostname === "appassets.androidplatform.net";

/** Xin trình duyệt không tự xóa dữ liệu; bị từ chối cũng không sao. */
export const askPersistence = () => navigator.storage?.persist?.().catch(() => false);

export async function getDeviceStatus(): Promise<DeviceStatus> {
  const { status, lastWriteFailed } = saveStore.getState();
  const key = lastWriteFailed ? "failed" : status === "new" || status === "loading" ? "ok" : status;
  const registration = await navigator.serviceWorker?.getRegistration().catch(() => undefined);
  return {
    saveMessage: text[`parent.save.${key}`],
    persisted: (await navigator.storage?.persisted?.().catch(() => false)) ?? false,
    offlineReady: isPackaged() || Boolean(registration?.active),
  };
}
