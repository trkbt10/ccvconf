/**
 * ブーリアン入力コントロール（トグルスイッチ）
 */

import styles from "./BooleanControl.module.css";

type BooleanControlProps = {
  id: string;
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
};

export function BooleanControl({ id, value, onChange, disabled = false }: BooleanControlProps) {
  const handleChange = () => {
    if (!disabled) {
      onChange(!value);
    }
  };

  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={value}
      className={`${styles.toggle} ${value ? styles.on : styles.off}`}
      onClick={handleChange}
      disabled={disabled}
    >
      <span className={styles.track}>
        <span className={styles.thumb} />
      </span>
      <span className={styles.label}>{value ? "On" : "Off"}</span>
    </button>
  );
}
