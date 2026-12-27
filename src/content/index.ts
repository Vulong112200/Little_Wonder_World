import { text } from "./locales/vi/text";
import { worldText } from "./locales/vi/world";

export { text };
export { areas, characters, getArea, HOME_AREA_ID } from "./world";

const all: Record<string, string> = { ...text, ...worldText };

/** Chữ theo ID nằm trong content. Test content bảo đảm mọi ID được dùng đều có chữ. */
export const textOf = (id: string): string => all[id] ?? "";
