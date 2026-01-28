/**
 * 数値入力コントロール
 */

import type { NumberValueType } from "@/settings-schema/value-type.ts";
import styles from "./NumberControl.module.css";

type NumberControlProps = {
  id: string;
  value: number;
  valueType: NumberValueType;
  onChange: (value: number) => void;
  disabled?: boolean;
};

export function NumberControl({ id, value, valueType, onChange, disabled = false }: NumberControlProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseFloat(e.target.value);
    if (!isNaN(parsed)) {
      onChange(parsed);
    }
  };

  return (
    <div className={styles.container}>
      <input
        id={id}
        type="number"
        className={styles.input}
        value={value}
        onChange={handleChange}
        min={valueType.min}
        max={valueType.max}
        step={valueType.step ?? 1}
        disabled={disabled}
      />
      {(valueType.min !== undefined || valueType.max !== undefined) && (
        <span className={styles.range}>
          {valueType.min !== undefined && `Min: ${valueType.min}`}
          {valueType.min !== undefined && valueType.max !== undefined && " | "}
          {valueType.max !== undefined && `Max: ${valueType.max}`}
        </span>
      )}
    </div>
  );
}
