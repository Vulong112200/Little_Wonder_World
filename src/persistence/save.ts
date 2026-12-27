import { LEVELS, type AppSettings, type Level, type MiniGameProgress, type SaveData, type SessionSummary } from "../contracts";

export const SCHEMA_VERSION = 2;

export function createDefaultSave(): SaveData {
  return {
    schemaVersion: SCHEMA_VERSION,
    updatedAt: "",
    settings: {
      volume: { voice: 1, music: 0.3, sfx: 0.6 },
      reducedMotion: null,
      breakReminderMinutes: 15,
      lockedLevel: {},
      hiddenGameIds: [],
    },
    world: { lastAreaId: "", visitedAreaIds: [], discoveredObjectIds: [], flags: [] },
    games: {},
    learning: {},
    rewards: { stickerIds: [] },
    recentSessions: [],
  };
}

type Json = Record<string, unknown>;
/** migrations[n] đổi save từ version n sang n + 1. */
export type Migrations = Record<number, (save: Json) => Json>;
const migrations: Migrations = {
  // Thêm mức hard. Trò hỏng thì để nguyên cho validate từ chối.
  1: (save) => ({
    ...save,
    games: isObject(save.games)
      ? Object.fromEntries(Object.entries(save.games).map(([id, game]) =>
        [id, isObject(game) && isObject(game.completedByLevel) ? { ...game, completedByLevel: { ...game.completedByLevel, hard: 0 } } : game]))
      : save.games,
  }),
};

export type ParsedSave = { status: "ok"; save: SaveData } | { status: "newer" } | { status: "invalid" };

/** Đọc dữ liệu thô: migrate nếu cũ, kiểm tra, sửa phần cài đặt hỏng. */
export function parseSave(raw: unknown, steps: Migrations = migrations, target: number = SCHEMA_VERSION): ParsedSave {
  if (!isObject(raw) || !isCount(raw.schemaVersion)) return { status: "invalid" };
  if (raw.schemaVersion > target) return { status: "newer" };
  try {
    let data: Json = structuredClone(raw);
    for (let version = raw.schemaVersion; version < target; version++) {
      const step = steps[version];
      if (!step) return { status: "invalid" };
      data = { ...step(data), schemaVersion: version + 1 };
    }
    const save = validate(data);
    return save ? { status: "ok", save } : { status: "invalid" };
  } catch {
    return { status: "invalid" };
  }
}

function validate(data: Json): SaveData | null {
  const { world, games, learning, rewards } = data;
  if (!isObject(world) || typeof world.lastAreaId !== "string") return null;
  if (!isStrings(world.visitedAreaIds) || !isStrings(world.discoveredObjectIds) || !isStrings(world.flags)) return null;
  if (!isObject(games) || !Object.values(games).every(isGameProgress)) return null;
  if (!isObject(learning) || !Object.values(learning).every(isLearningStatus)) return null;
  if (!isObject(rewards) || !isStrings(rewards.stickerIds)) return null;
  return {
    ...(data as unknown as SaveData),
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : "",
    settings: repairSettings(data.settings),
    recentSessions: Array.isArray(data.recentSessions) ? data.recentSessions.filter(isSession) : [],
  };
}

function repairSettings(raw: unknown): AppSettings {
  const fallback = createDefaultSave().settings;
  if (!isObject(raw)) return fallback;
  const volume = isObject(raw.volume) ? raw.volume : {};
  const level = (key: "voice" | "music" | "sfx") => {
    const value = volume[key];
    return typeof value === "number" && value >= 0 && value <= 1 ? value : fallback.volume[key];
  };
  const minutes = raw.breakReminderMinutes;
  const locked = isObject(raw.lockedLevel) ? Object.entries(raw.lockedLevel) : [];
  return {
    volume: { voice: level("voice"), music: level("music"), sfx: level("sfx") },
    reducedMotion: typeof raw.reducedMotion === "boolean" ? raw.reducedMotion : null,
    breakReminderMinutes:
      minutes === null || (isCount(minutes) && minutes > 0) ? minutes : fallback.breakReminderMinutes,
    lockedLevel: Object.fromEntries(locked.filter((entry): entry is [string, Level] => isLevel(entry[1]))),
    hiddenGameIds: isStrings(raw.hiddenGameIds) ? raw.hiddenGameIds : [],
  };
}

const isObject = (value: unknown): value is Json =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const isStrings = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");
const isCount = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 0;
const isLevel = (value: unknown): value is Level => LEVELS.some((level) => level === value);
const isLearningStatus = (value: unknown) =>
  value === "tried" || value === "completed-with-help" || value === "completed-independently";

function isGameProgress(value: unknown): value is MiniGameProgress {
  if (!isObject(value) || !isObject(value.completedByLevel)) return false;
  const { completedByLevel } = value;
  return [...LEVELS.map((level) => completedByLevel[level]), value.streakUnaided, value.streakMuchHelp].every(isCount) && isLevel(value.currentLevel);
}

function isSession(value: unknown): value is SessionSummary {
  return (
    isObject(value) &&
    [value.sessionId, value.gameId, value.day].every((item) => typeof item === "string") &&
    (value.outcome === "completed" || value.outcome === "exited")
  );
}
