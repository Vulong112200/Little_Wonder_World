import styles from "./Button.module.css";

// Path trong khung 24 x 24. Thêm hình khi có màn hình cần.
const ICONS = {
  pause: "M6 4h4v16H6zM14 4h4v16h-4z",
  replay: "M3 9v6h4l5 5V4L7 9zM15 8.5a4.5 4.5 0 0 1 0 7v-2.2a2.5 2.5 0 0 0 0-2.6zM15 4.5a8.5 8.5 0 0 1 0 15v-2.2a6.5 6.5 0 0 0 0-10.6z",
  library: "M11 6C8.500 4.200 5.500 4 3 4.600v13.800c2.500-.6 5.500-.4 8 1.400zM13 6c2.500-1.800 5.500-2 8-1.400v13.800c-2.500-.6-5.500-.4-8 1.400z",
  back: "M11 5v5h9v4h-9v5l-8-7z",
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
