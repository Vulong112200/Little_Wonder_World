import { createHash } from "node:crypto";

/** Tên file giọng lấy từ chính câu đọc: đổi chữ là đổi tên file, nên test thấy ngay câu nào chưa tạo lại. */
export const voiceFile = (/** @type {string} */ text) => `${createHash("sha256").update(text).digest("hex").slice(0, 12)}.m4a`;
