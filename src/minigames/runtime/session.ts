import type { Level, MiniGameResult, Support } from "../../contracts";

const ORDER: Support[] = ["none", "some", "much"];

/** Một phiên chơi. Runtime tạo kết quả, trò chơi không tự chế được; mỗi phiên chỉ báo kết quả một lần. */
export function createSession(sessionId: string, gameId: string, level: Level) {
  let roundsCompleted = 0;
  let support: Support = "none";
  let ended = false;
  const end = (outcome: MiniGameResult["outcome"]): MiniGameResult | null => {
    if (ended) return null;
    ended = true;
    return { sessionId, gameId, outcome, level, roundsCompleted, support };
  };
  return {
    roundComplete(round: { support: Support }) {
      if (ended) return;
      roundsCompleted++;
      if (ORDER.indexOf(round.support) > ORDER.indexOf(support)) support = round.support;
    },
    finish: () => end("completed"),
    exit: () => end("exited"),
  };
}
