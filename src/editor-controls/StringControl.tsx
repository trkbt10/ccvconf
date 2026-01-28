/**
 * 文字列入力コントロール
 */

import type { StringValueType } from "@/settings-schema/value-type.ts";
import styles from "./StringControl.module.css";

type StringControlProps = {
  id: string;
  value: string;
  valueType: StringValueType;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export function StringControl({ id, value, valueType, onChange, disabled = false }: StringControlProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  if (valueType.multiline) {
    return (
      <textarea
        id={id}
        className={styles.textarea}
        value={value}
        onChange={handleChange}
        placeholder={valueType.placeholder}
        disabled={disabled}
        rows={4}
      />
    );
  }

  return (
    <input
      id={id}
      type="text"
      className={styles.input}
      value={value}
      onChange={handleChange}
      placeholder={valueType.placeholder}
      disabled={disabled}
    />
  );
}
