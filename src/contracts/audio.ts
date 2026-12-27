export type SfxId = "tap" | "pop" | "success" | "sparkle" | "soft" | "water" | "door" | "bell" | "paper" | "leaf";

/** Phần audio mà thế giới và mini-game được dùng. */
export interface AudioPort {
  /**
   * Dừng câu đang nói rồi đọc lần lượt các câu này. Promise xong khi đã yên lặng: đọc hết, hoặc bị dừng.
   * Có câu khác chen vào thì chờ cả câu đó.
   */
  speak(...lineIds: string[]): Promise<void>;
  playSfx(id: SfxId): void;
  stopVoice(): void;
}
