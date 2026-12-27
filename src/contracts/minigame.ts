import type { ComponentType } from "react";
import type { AudioPort } from "./audio";
import type { Level, Outcome } from "./save";

/** Mức trợ giúp đã cần: chọn độ khó, không phải điểm, không hiện cho bé. */
export type Support = "none" | "some" | "much";
export type SkillArea = "vietnamese" | "math" | "logic" | "discovery" | "english" | "creativity";

export interface MiniGameInfo {
  id: string;
  titleId: string;
  skillArea: SkillArea;
  /** Chỉ những kỹ năng thật sự được luyện ở mức đó. */
  skillIds: Record<Level, string[]>;
  ageRange: [number, number];
  estimatedMinutes: number;
  thumbnailAssetId: string;
  /** Người nhờ bé và nơi diễn ra, để trò thuộc về thế giới dù mở từ Thư viện. */
  hostAssetId: string;
  backgroundAssetId: string;
  instructionLineId: string;
}

export interface MiniGameDefinition extends MiniGameInfo {
  load: () => Promise<{ default: ComponentType<MiniGameProps> }>;
}

/** Trò chơi chỉ biết những thứ này: không biết mở từ đâu, không tự lưu. */
export interface MiniGameProps {
  level: Level;
  paused: boolean;
  /** Câu hướng dẫn cho lần chơi đầu, kèm làm mẫu; null khi bé đã chơi xong trò này ít nhất một lần. */
  instructionLineId: string | null;
  audio: AudioPort;
  onRoundComplete: (round: { support: Support }) => void;
  onFinish: () => void;
}

export type LaunchSource = { from: "adventure"; objectId: string } | { from: "library" };

export interface MiniGameResult {
  sessionId: string;
  gameId: string;
  outcome: Outcome;
  level: Level;
  roundsCompleted: number;
  support: Support;
}
