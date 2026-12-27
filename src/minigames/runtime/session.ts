import type { Level, MiniGameResult, Support } from "../../contracts";

/** Cứ bốn lượt thì bỏ qua một lượt cần gợi ý: lỡ tay một lần không có nghĩa là chưa tự làm được. */
const SLIP_EVERY = 4;

/** Mức hỗ trợ của cả phiên. Phiên dưới bốn lượt thì mọi lượt đều phải tự làm. */
export function sessionSupport(rounds: readonly Support[]): Support {
  if (rounds.includes("much")) return "much";
  return rounds.filter((support) => support === "some").length > Math.floor(rounds.length / SLIP_EVERY) ? "some" : "none";
}

/** Một phiên chơi. Runtime tạo kết quả, trò chơi không tự chế được; mỗi phiên chỉ báo kết quả một lần. */
export function createSession(sessionId: string, gameId: string, level: Level) {
  const rounds: Support[] = [];
  let ended = false;
  const end = (outcome: MiniGameResult["outcome"]): MiniGameResult | null => {
    if (ended) return null;
    ended = true;
    return { sessionId, gameId, outcome, level, roundsCompleted: rounds.length, support: sessionSupport(rounds) };
  };
  return {
    roundComplete(round: { support: Support }) {
      if (!ended) rounds.push(round.support);
    },
    finish: () => end("completed"),
    exit: () => end("exited"),
  };
}
