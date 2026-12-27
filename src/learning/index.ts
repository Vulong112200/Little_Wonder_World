import type { LearningStatus, Level, MiniGameResult, SaveData } from "../contracts";

const LEVELS: Level[] = ["intro", "easy", "medium"];
const STATUSES: LearningStatus[] = ["tried", "completed-with-help", "completed-independently"];
const UP_AFTER = 3;
const DOWN_AFTER = 2;
const INDEPENDENT_AFTER = 2;

/** Mức cho lần mở tới: phụ huynh khóa thì dùng mức khóa. Giống nhau cho cả hai lối vào. */
export const pickLevel = (save: SaveData, gameId: string): Level =>
  save.settings.lockedLevel[gameId] ?? save.games[gameId]?.currentLevel ?? "intro";

/**
 * Cập nhật độ khó và trạng thái kỹ năng sau một phiên (docs/10 §4). Gọi sau `recordSession`.
 * Phiên thoát giữa chừng không ảnh hưởng độ khó. Trạng thái kỹ năng chỉ đi lên.
 */
export function recordLearning(save: SaveData, { gameId, outcome, level, support }: MiniGameResult, skillIds: readonly string[]): SaveData {
  const game = save.games[gameId];
  if (outcome === "exited" || !game) return { ...save, learning: raise(save.learning, skillIds, "tried") };

  // Mức vừa chơi khác mức đang theo dõi (phụ huynh đổi khóa): chuỗi cũ không còn ý nghĩa.
  const sameLevel = game.currentLevel === level;
  let streakUnaided = support === "none" ? (sameLevel ? game.streakUnaided : 0) + 1 : 0;
  let streakMuchHelp = support === "much" ? (sameLevel ? game.streakMuchHelp : 0) + 1 : 0;
  const learning = raise(save.learning, skillIds, streakUnaided >= INDEPENDENT_AFTER ? "completed-independently" : "completed-with-help");

  let index = LEVELS.indexOf(level);
  if (streakUnaided >= UP_AFTER && index < LEVELS.length - 1) {
    index++;
    streakUnaided = 0;
  } else if (streakMuchHelp >= DOWN_AFTER && index > 0) {
    index--;
    streakMuchHelp = 0;
  }
  const next = { ...game, currentLevel: LEVELS[index]!, streakUnaided, streakMuchHelp };
  return { ...save, learning, games: { ...save.games, [gameId]: next } };
}

function raise(learning: SaveData["learning"], skillIds: readonly string[], status: LearningStatus) {
  const next = { ...learning };
  for (const id of skillIds) {
    const current = next[id];
    if (!current || STATUSES.indexOf(status) > STATUSES.indexOf(current)) next[id] = status;
  }
  return next;
}
