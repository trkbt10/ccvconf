/**
 * 列挙型選択コントロール
 */

import type { EnumValueType } from "@/settings-schema/value-type.ts";
import styles from "./EnumControl.module.css";

type EnumControlProps = {
  id: string;
  value: string;
  valueType: EnumValueType;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export function EnumControl({ id, value, valueType, onChange, disabled = false }: EnumControlProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={styles.container}>
      <select id={id} className={styles.select} value={value} onChange={handleChange} disabled={disabled}>
        {valueType.options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <span className={styles.arrow}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>
  );
}
