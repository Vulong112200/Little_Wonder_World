import styles from "./Button.module.css";
import { Icon, type IconName } from "./Icon";

interface Props {
  /** Bắt buộc: bé chưa biết đọc (AC-07). */
  icon: IconName;
  secondary?: boolean;
  onClick: () => void;
  children: string;
}

/** Nút chính của màn hình. */
export function BigButton({ icon, secondary, onClick, children }: Props) {
  return (
    <button type="button" className={styles.big} data-secondary={secondary || undefined} onClick={onClick}>
      <Icon name={icon} />
      {children}
    </button>
  );
}
