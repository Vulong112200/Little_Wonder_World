import voice from "./voice.json";

/** Một file asset và quyền sử dụng của nó (docs/12 §6). Thiếu license hoặc người rà soát thì không phát hành. */
export interface AssetEntry {
  path: string; // tương đối với thư mục public
  source: string;
  license: string;
  reviewedBy: string;
  placeholder?: boolean;
}

/**
 * lineId -> file giọng đọc, do `npm run build:voice` tạo. Chủ dự án đã duyệt giọng; từng câu vẫn cần nghe duyệt (Q-06).
 * Câu thiếu file sẽ hiện phụ đề.
 * SFX và nhạc được tổng hợp trong src/audio/synth.ts, hình là SVG trong src/ui/art, nên không có file ở đây.
 */
export const voiceManifest: Record<string, AssetEntry> = Object.fromEntries(
  Object.entries(voice).map(([lineId, file]) => [lineId, {
    path: `audio/vi/${file}`,
    source: "Piper 1.9.2, giọng vi_VN-vais1000-medium",
    license: "CC BY 4.0 (VAIS-1000)",
    reviewedBy: "Chủ dự án (duyệt giọng chung, 2026-12-27)",
  }]),
);
