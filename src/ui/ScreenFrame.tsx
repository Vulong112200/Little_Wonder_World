import type { ReactNode } from "react";
import styles from "./ScreenFrame.module.css";

/** Khung toàn màn hình cho các màn không phải cảnh: nội dung ở giữa, tránh mép. */
export function ScreenFrame({ children }: { children: ReactNode }) {
  return <main className={styles.frame}>{children}</main>;
}
