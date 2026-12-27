/** Từ dễ tới khó. */
export const LEVELS = ["intro", "easy", "medium", "hard"] as const;
export type Level = (typeof LEVELS)[number];
export type Outcome = "completed" | "exited";

/** Bản save duy nhất, xem docs/11. Đổi cấu trúc thì tăng schemaVersion và thêm migration. */
export interface SaveData {
  schemaVersion: 2;
  updatedAt: string;
  settings: AppSettings;
  world: WorldProgress;
  games: Record<string, MiniGameProgress>;
  learning: Record<string, LearningStatus>;
  rewards: { stickerIds: string[] };
  recentSessions: SessionSummary[];
}

export interface Volume {
  voice: number;
  music: number;
  sfx: number;
}

export interface AppSettings {
  volume: Volume;
  /** null = theo hệ thống. */
  reducedMotion: boolean | null;
  breakReminderMinutes: number | null;
  lockedLevel: Record<string, Level>;
  hiddenGameIds: string[];
}

export interface WorldProgress {
  lastAreaId: string;
  visitedAreaIds: string[];
  discoveredObjectIds: string[];
  flags: string[];
}

export interface MiniGameProgress {
  completedByLevel: Record<Level, number>;
  currentLevel: Level;
  streakUnaided: number;
  streakMuchHelp: number;
}

export type LearningStatus = "tried" | "completed-with-help" | "completed-independently";

export interface SessionSummary {
  sessionId: string;
  gameId: string;
  day: string;
  outcome: Outcome;
}
