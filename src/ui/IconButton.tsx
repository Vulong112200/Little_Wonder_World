import styles from "./Button.module.css";

// Path trong khung 24 x 24. Thêm hình khi có màn hình cần.
const ICONS = {
  pause: "M6 4h4v16H6zM14 4h4v16h-4z",
};

interface Props {
  icon: keyof typeof ICONS;
  /** Nhãn cho trình đọc màn hình, vì nút không có chữ. */
  label: string;
  onClick: () => void;
}

export function IconButton({ icon, label, onClick }: Props) {
  return (
    <button type="button" className={styles.icon} aria-label={label} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={ICONS[icon]} />
      </svg>
    </button>
  );
}
