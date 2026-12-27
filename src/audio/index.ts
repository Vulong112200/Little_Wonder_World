import { voiceManifest } from "../assets";
import { createAudioPlayer } from "./player";
import { createWebBackend } from "./webBackend";

export type { AudioPlayer } from "./player";

/** Bộ phát duy nhất của app. Không module nào khác được tự tạo Audio. */
export const audio = createAudioPlayer(createWebBackend(), (lineId) => voiceManifest[lineId]?.path ?? null);
