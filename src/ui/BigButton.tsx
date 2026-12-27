import type { ReactNode } from "react";
import styles from "./Button.module.css";

/** Nút chính của màn hình. */
export function BigButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className={styles.big} onClick={onClick}>
      {children}
    </button>
  );
}
