import styles from "./Caption.module.css";

/** Phụ đề của câu đang đọc. Không chặn cú chạm. */
export const Caption = ({ children }: { children: string }) => (
  <p className={styles.caption} aria-live="polite">{children}</p>
);
