/**
 * 配列入力コントロール
 */

import { useState } from "react";
import { X } from "lucide-react";
import type { ArrayValueType } from "@/settings-schema/value-type.ts";
import styles from "./ArrayControl.module.css";

type ArrayControlProps = {
  id: string;
  value: string[];
  valueType: ArrayValueType;
  onChange: (value: string[]) => void;
  disabled?: boolean;
};

export function ArrayControl({ id, value, onChange, disabled = false }: ArrayControlProps) {
  const [inputValue, setInputValue] = useState("");

  const handleAdd = () => {
    if (inputValue.trim() && !disabled) {
      onChange([...value, inputValue.trim()]);
      setInputValue("");
    }
  };

  const handleRemove = (index: number) => {
    if (!disabled) {
      const newValue = [...value];
      newValue.splice(index, 1);
      onChange(newValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.inputRow}>
        <input
          id={id}
          type="text"
          className={styles.input}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add item..."
          disabled={disabled}
        />
        <button
          type="button"
          className={styles.addButton}
          onClick={handleAdd}
          disabled={disabled || !inputValue.trim()}
        >
          Add
        </button>
      </div>

      {value.length > 0 && (
        <ul className={styles.list}>
          {value.map((item, index) => (
            <li key={index} className={styles.item}>
              <code className={styles.itemValue}>{item}</code>
              <button
                type="button"
                className={styles.removeButton}
                onClick={() => handleRemove(index)}
                disabled={disabled}
                aria-label={`Remove ${item}`}
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {value.length === 0 && <p className={styles.empty}>No items added</p>}
    </div>
  );
}
