/** Một file asset và quyền sử dụng của nó (docs/12 §6). Thiếu license hoặc người rà soát thì không phát hành. */
export interface AssetEntry {
  path: string; // tương đối với thư mục public
  source: string;
  license: string;
  reviewedBy: string;
  placeholder?: boolean;
}

/**
 * lineId -> file giọng đọc. Trống vì giọng nữ chưa được chọn (Q-03); câu thiếu file sẽ hiện phụ đề.
 * SFX và nhạc được tổng hợp trong src/audio/synth.ts, hình là SVG trong src/ui/art, nên không có file ở đây.
 */
export const voiceManifest: Record<string, AssetEntry> = {};
