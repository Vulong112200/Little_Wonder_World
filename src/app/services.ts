import { audio } from "../audio";
import { text } from "../content";
import type { DeviceStatus } from "../parent";
import { createSaveStorage, indexedDbSlots } from "../persistence";
import { createSaveStore } from "./saveStore";

export { audio };
export const saveStore = createSaveStore(createSaveStorage(indexedDbSlots));

/** Xin trình duyệt không tự xóa dữ liệu; bị từ chối cũng không sao. */
export const askPersistence = () => navigator.storage?.persist?.().catch(() => false);

export async function getDeviceStatus(): Promise<DeviceStatus> {
  const { status, lastWriteFailed } = saveStore.getState();
  const key = lastWriteFailed ? "failed" : status === "new" || status === "loading" ? "ok" : status;
  const registration = await navigator.serviceWorker?.getRegistration().catch(() => undefined);
  return {
    saveMessage: text[`parent.save.${key}`],
    persisted: (await navigator.storage?.persisted?.().catch(() => false)) ?? false,
    offlineReady: Boolean(registration?.active),
  };
}
