import type { ReactNode } from "react";
import styles from "./Card.module.css";

/** Khối nền trắng nhóm một nội dung. */
export function Card({ children }: { children: ReactNode }) {
  return <div className={styles.card}>{children}</div>;
}
