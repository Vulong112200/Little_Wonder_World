import { activityOf } from "../content";
import type { MiniGameResult, SaveData } from "../contracts";
import { recordLearning } from "../learning";
import { isRecorded, recordSession } from "../progress";
import { rewardResult, type Granted } from "../rewards";

/** Áp kết quả một phiên vào save: progress -> learning -> rewards, rồi app ghi một lần. Không biết trò được mở từ đâu. */
export function applyResult(save: SaveData, result: MiniGameResult, skillIds: readonly string[], day: string): Granted {
  if (isRecorded(save, result.sessionId)) return { save, newStickerIds: [] };
  const recorded = recordLearning(recordSession(save, result, day), result, skillIds);
  return rewardResult(recorded, result, activityOf(result.gameId)?.activity.completedFlag);
}

/** Ngày theo giờ máy, dạng 2026-12-27. */
export const localDay = (now = new Date()) =>
  [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, "0")).join("-");

let counter = 0;
/** crypto.randomUUID cần HTTPS nên không dùng; chỉ cần khác nhau trong 20 phiên gần nhất. */
export const newSessionId = () => `${Date.now().toString(36)}-${counter++}`;
