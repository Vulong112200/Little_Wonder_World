import { Art } from "../../ui";
import styles from "./Game.module.css";

/** Bàn tay chỉ vào việc cần làm tiếp theo. Chỉ làm mẫu, không bao giờ tự chọn thay bé. Đặt bên trong nút được chỉ. */
export const HelpHand = ({ show }: { show: boolean }) =>
  show ? <span className={styles.hand} data-hand aria-hidden="true"><Art id="hand" /></span> : null;
