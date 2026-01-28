/**
 * 列挙型選択コントロール
 */

import { ChevronDown } from "lucide-react";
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
        <ChevronDown size={12} />
      </span>
    </div>
  );
}
