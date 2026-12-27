import type { ReactNode } from "react";

/** assetId -> [rộng, cao, hình]. Nét viền mặc định do <Art> đặt. */
export type ArtSet = Record<string, [width: number, height: number, content: ReactNode]>;
export const INK = "#3b2f2f";
