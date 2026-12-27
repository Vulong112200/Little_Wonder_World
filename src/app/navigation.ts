export type Screen = "start" | "world" | "pause" | "parent";

/** Màn hình nút Back dẫn tới; null là để hệ thống tự xử lý (thoát app). Xem docs/04 §5. */
export function backTarget(screen: Screen): Screen | null {
  switch (screen) {
    case "start":
      return null;
    case "world":
      return "pause";
    case "pause":
    case "parent":
      return "world";
  }
}
