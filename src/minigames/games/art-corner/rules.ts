import { artPictures } from "../../../content";
import type { Level } from "../../../contracts";
import { shuffle } from "../../kit";

export interface Stamp {
  key: number;
  id: string;
  x: number;
  y: number;
}

export const WIDTH = 400;
export const HEIGHT = 300;
export const STAMP_SIZE = 56;
const MAX_STAMPS = 30; // đủ kín tranh; nhiều hơn thì hình cũ nhất nhường chỗ

/** Ba tranh cho bé tự chọn. */
export const picturesFor = (level: Level) => shuffle(artPictures.filter((picture) => picture.level === level)).slice(0, 3);

const inside = (value: number, size: number) => Math.min(size - STAMP_SIZE / 2, Math.max(STAMP_SIZE / 2, value));

/** Dán một hình; luôn nằm trọn trong tranh dù bé chạm sát mép. */
export function addStamp(stamps: readonly Stamp[], id: string, x: number, y: number): Stamp[] {
  const key = (stamps.at(-1)?.key ?? 0) + 1;
  return [...stamps, { key, id, x: inside(x, WIDTH), y: inside(y, HEIGHT) }].slice(-MAX_STAMPS);
}

/** Câu kết: cùng đọc tên các màu bé đã dùng, nhiều nhất bốn màu. Không khen chê đẹp xấu. */
export function closingLines(fills: Readonly<Record<string, string>>): string[] {
  const colors = [...new Set(Object.values(fills))].slice(0, 4);
  return ["art.done", ...(colors.length > 0 ? ["art.colors", ...colors.map((id) => `art.color.${id}`)] : [])];
}
