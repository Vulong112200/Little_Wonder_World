import type { LaunchSource } from "../contracts";

/** Màn đang hiện. `invite` và `game` nhớ nơi mở để quay về đúng chỗ. */
export type Screen =
  | { name: "start" | "world" | "pause" | "parent" | "library" | "stickers" | "break" }
  | { name: "invite" | "game"; gameId: string; source: LaunchSource };

export const callerOf = (source: LaunchSource): Screen => ({ name: source.from === "library" ? "library" : "world" });

/** Màn hình nút Back dẫn tới; null là để hệ thống tự xử lý (thoát app). Xem docs/04 §5. */
export function backTarget(screen: Screen): Screen | null {
  switch (screen.name) {
    case "start":
      return null;
    case "world":
      return { name: "pause" };
    case "invite":
    case "game":
      return callerOf(screen.source);
    default:
      return { name: "world" };
  }
}
