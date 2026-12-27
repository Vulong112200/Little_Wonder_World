import styles from "./Button.module.css";
import { Icon, type IconName } from "./Icon";

interface Props {
  icon: IconName;
  /** Nhãn cho trình đọc màn hình, vì nút không có chữ. */
  label: string;
  onClick: () => void;
}

export function IconButton({ icon, label, onClick }: Props) {
  return (
    <button type="button" className={styles.icon} aria-label={label} onClick={onClick}>
      <Icon name={icon} />
    </button>
  );
}
