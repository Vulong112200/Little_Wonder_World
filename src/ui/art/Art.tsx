import type { CSSProperties } from "react";
import { characters } from "./characters";
import { lessons } from "./lessons";
import { objects } from "./objects";
import { scenery } from "./scenery";
import { things } from "./things";
import { INK, type ArtSet } from "./types";

const ART: ArtSet = { ...characters, ...objects, ...scenery, ...things, ...lessons };
const MISSING: ArtSet[string] = [100, 100, <circle key="m" cx="50" cy="50" r="42" fill="#ffd970" />];

export const hasArt = (id: string) => Object.hasOwn(ART, id);

interface Props {
  id: string;
  /** Cắt một phần hình để làm mảnh ghép: "x y rộng cao". */
  viewBox?: string;
  className?: string;
  style?: CSSProperties;
}

/** Hình theo assetId, chỉ để trang trí; nhãn nằm ở nút bao ngoài. Thiếu hình thì hiện hình thay thế. */
export function Art({ id, viewBox, className, style }: Props) {
  const [width, height, content] = ART[id] ?? MISSING;
  const outlined = !id.startsWith("bg-");
  return (
    <svg
      viewBox={viewBox ?? `0 0 ${width} ${height}`}
      className={className}
      style={style}
      aria-hidden="true"
      stroke={outlined ? INK : "none"}
      strokeWidth="5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {content}
    </svg>
  );
}
