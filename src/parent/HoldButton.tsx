import { useEffect, useState } from "react";
import styles from "./Parent.module.css";

const HOLD_MS = 3000;

/** Nút phải giữ 3 giây: rào chạm nhầm, không phải bảo mật (docs/04 §9). */
export function HoldButton({ label, onHold }: { label: string; onHold: () => void }) {
  const [holding, setHolding] = useState(false);

  useEffect(() => {
    if (!holding) return;
    const timer = setTimeout(onHold, HOLD_MS);
    return () => clearTimeout(timer);
  }, [holding, onHold]);

  const release = () => setHolding(false);
  return (
    <button
      type="button"
      className={styles.hold}
      data-holding={holding}
      onPointerDown={() => setHolding(true)}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      onKeyDown={(event) => (event.key === " " || event.key === "Enter") && setHolding(true)}
      onKeyUp={release}
      onBlur={release}
      onContextMenu={(event) => event.preventDefault()}
    >
      {label}
    </button>
  );
}
