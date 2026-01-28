/**
 * キーバリュー入力コントロール（環境変数など）
 */

import { useState } from "react";
import type { KeyValueValueType } from "@/settings-schema/value-type.ts";
import styles from "./KeyValueControl.module.css";

type KeyValueControlProps = {
  id: string;
  value: Record<string, string>;
  valueType: KeyValueValueType;
  onChange: (value: Record<string, string>) => void;
  disabled?: boolean;
};

export function KeyValueControl({ id, value, valueType, onChange, disabled = false }: KeyValueControlProps) {
  const [keyInput, setKeyInput] = useState("");
  const [valueInput, setValueInput] = useState("");

  const entries = Object.entries(value);

  const handleAdd = () => {
    if (keyInput.trim() && !disabled) {
      onChange({
        ...value,
        [keyInput.trim()]: valueInput,
      });
      setKeyInput("");
      setValueInput("");
    }
  };

  const handleRemove = (key: string) => {
    if (!disabled) {
      const newValue = { ...value };
      delete newValue[key];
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
          className={styles.keyInput}
          value={keyInput}
          onChange={(e) => setKeyInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={valueType.keyPlaceholder ?? "Key"}
          disabled={disabled}
        />
        <span className={styles.separator}>=</span>
        <input
          type="text"
          className={styles.valueInput}
          value={valueInput}
          onChange={(e) => setValueInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={valueType.valuePlaceholder ?? "Value"}
          disabled={disabled}
        />
        <button type="button" className={styles.addButton} onClick={handleAdd} disabled={disabled || !keyInput.trim()}>
          Add
        </button>
      </div>

      {entries.length > 0 && (
        <ul className={styles.list}>
          {entries.map(([key, val]) => (
            <li key={key} className={styles.item}>
              <div className={styles.entry}>
                <code className={styles.entryKey}>{key}</code>
                <span className={styles.entrySeparator}>=</span>
                <code className={styles.entryValue}>{val}</code>
              </div>
              <button
                type="button"
                className={styles.removeButton}
                onClick={() => handleRemove(key)}
                disabled={disabled}
                aria-label={`Remove ${key}`}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.5 3.5L10.5 10.5M3.5 10.5L10.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}

      {entries.length === 0 && <p className={styles.empty}>No entries added</p>}
    </div>
  );
}
