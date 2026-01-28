/**
 * 権限ルール入力コントロール
 */

import { useState } from "react";
import type { PermissionRule } from "@/settings-schema/value-type.ts";
import styles from "./PermissionRulesControl.module.css";

type PermissionRulesControlProps = {
  id: string;
  value: PermissionRule[];
  onChange: (value: PermissionRule[]) => void;
  disabled?: boolean;
};

const COMMON_TOOLS = ["Bash", "Read", "Write", "Edit", "Glob", "Grep", "WebFetch", "WebSearch", "Task"] as const;

export function PermissionRulesControl({ id, value, onChange, disabled = false }: PermissionRulesControlProps) {
  const [tool, setTool] = useState("Bash");
  const [prompt, setPrompt] = useState("");
  const [path, setPath] = useState("");

  const handleAdd = () => {
    if (tool && !disabled) {
      const newRule: PermissionRule = {
        tool,
        ...(prompt ? { prompt } : {}),
        ...(path ? { path } : {}),
      };
      onChange([...value, newRule]);
      setTool("Bash");
      setPrompt("");
      setPath("");
    }
  };

  const handleRemove = (index: number) => {
    if (!disabled) {
      const newValue = [...value];
      newValue.splice(index, 1);
      onChange(newValue);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        <div className={styles.formRow}>
          <label className={styles.formLabel}>Tool</label>
          <select
            id={id}
            className={styles.select}
            value={tool}
            onChange={(e) => setTool(e.target.value)}
            disabled={disabled}
          >
            {COMMON_TOOLS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formRow}>
          <label className={styles.formLabel}>Prompt (optional)</label>
          <input
            type="text"
            className={styles.input}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., bun test, npm install"
            disabled={disabled}
          />
        </div>

        <div className={styles.formRow}>
          <label className={styles.formLabel}>Path (optional)</label>
          <input
            type="text"
            className={styles.input}
            value={path}
            onChange={(e) => setPath(e.target.value)}
            placeholder="e.g., /src/**/*.ts"
            disabled={disabled}
          />
        </div>

        <button type="button" className={styles.addButton} onClick={handleAdd} disabled={disabled || !tool}>
          Add Rule
        </button>
      </div>

      {value.length > 0 && (
        <ul className={styles.list}>
          {value.map((rule, index) => (
            <li key={index} className={styles.item}>
              <div className={styles.ruleContent}>
                <span className={styles.toolBadge}>{rule.tool}</span>
                {rule.prompt && (
                  <span className={styles.ruleDetail}>
                    <span className={styles.ruleLabel}>prompt:</span>
                    <code>{rule.prompt}</code>
                  </span>
                )}
                {rule.path && (
                  <span className={styles.ruleDetail}>
                    <span className={styles.ruleLabel}>path:</span>
                    <code>{rule.path}</code>
                  </span>
                )}
              </div>
              <button
                type="button"
                className={styles.removeButton}
                onClick={() => handleRemove(index)}
                disabled={disabled}
                aria-label="Remove rule"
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

      {value.length === 0 && <p className={styles.empty}>No rules defined</p>}
    </div>
  );
}
