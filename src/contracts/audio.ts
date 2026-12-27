export type SfxId = "tap" | "pop" | "success" | "sparkle" | "soft" | "water" | "door" | "bell" | "paper" | "leaf";

/** Phần audio mà thế giới và mini-game được dùng. */
export interface AudioPort {
  /** Dừng câu đang nói rồi đọc lần lượt các câu này. */
  speak(...lineIds: string[]): void;
  playSfx(id: SfxId): void;
  stopVoice(): void;
}
