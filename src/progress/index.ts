import type { MiniGameResult, SaveData } from "../contracts";

// Hàm thuần trên SaveData. Không có gì đổi thì trả về đúng save cũ để khỏi ghi lại.

const withItem = (items: string[], item: string) => (items.includes(item) ? items : [...items, item]);

export function visitArea(save: SaveData, areaId: string): SaveData {
  const { world } = save;
  const visitedAreaIds = withItem(world.visitedAreaIds, areaId);
  if (visitedAreaIds === world.visitedAreaIds && world.lastAreaId === areaId) return save;
  return { ...save, world: { ...world, lastAreaId: areaId, visitedAreaIds } };
}

export function discoverObject(save: SaveData, objectId: string): SaveData {
  const discoveredObjectIds = withItem(save.world.discoveredObjectIds, objectId);
  if (discoveredObjectIds === save.world.discoveredObjectIds) return save;
  return { ...save, world: { ...save.world, discoveredObjectIds } };
}

const MAX_SESSIONS = 20;

/** Đã ghi kết quả của phiên này chưa; báo hai lần không được cộng hai lần. */
export const isRecorded = (save: SaveData, sessionId: string) => save.recentSessions.some((s) => s.sessionId === sessionId);

export function recordSession(save: SaveData, result: MiniGameResult, day: string): SaveData {
  const { sessionId, gameId, outcome, level } = result;
  const recentSessions = [{ sessionId, gameId, day, outcome }, ...save.recentSessions].slice(0, MAX_SESSIONS);
  if (outcome === "exited") return { ...save, recentSessions };
  const game = save.games[gameId] ?? {
    completedByLevel: { intro: 0, easy: 0, medium: 0, hard: 0 }, currentLevel: "intro" as const, streakUnaided: 0, streakMuchHelp: 0,
  };
  const completedByLevel = { ...game.completedByLevel, [level]: game.completedByLevel[level] + 1 };
  return { ...save, recentSessions, games: { ...save.games, [gameId]: { ...game, completedByLevel } } };
}
