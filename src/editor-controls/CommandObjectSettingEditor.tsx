/**
 * コマンドオブジェクト設定エディタ
 *
 * statusLine や fileSuggestion など、コマンド実行オブジェクト用
 * クリックで展開/折りたたみ
 */

import { useState } from "react";
import type { SettingDefinition } from "@/settings-schema/setting-definition.ts";
import type { CommandObjectValueType, CommandObjectValue } from "@/settings-schema/value-type.ts";
import { useSettingValue, useSetSettingValue } from "@/settings-state/use-settings.ts";
import { useSettingTranslation } from "@/i18n/index.ts";
import styles from "./CommandObjectSettingEditor.module.css";

type CommandObjectSettingEditorProps = {
  definition: SettingDefinition;
};

export function CommandObjectSettingEditor({ definition }: CommandObjectSettingEditorProps) {
  const settingValue = useSettingValue(definition.key);
  const { setValue } = useSetSettingValue();
  const translation = useSettingTranslation(definition.key);
  const [isExpanded, setIsExpanded] = useState(false);

  const disabled = settingValue.source === "managed";
  const valueType = definition.valueType as CommandObjectValueType;
  const value = settingValue.value as CommandObjectValue | undefined;

  const hasPadding = valueType.properties.padding !== undefined;
  const summary = formatSummary(value);

  const handleCommandChange = (command: string) => {
    if (command === "") {
      setValue(definition.key, null);
      return;
    }
    setValue(definition.key, {
      type: "command",
      command,
      ...(hasPadding && value?.padding !== undefined ? { padding: value.padding } : {}),
    });
  };

  const handlePaddingChange = (padding: number | null) => {
    if (!value?.command) {
      return;
    }
    if (padding === null) {
      setValue(definition.key, { type: value.type, command: value.command });
    } else {
      setValue(definition.key, { ...value, padding });
    }
  };

  return (
    <div className={`${styles.container} ${isExpanded ? styles.expanded : ""}`}>
      <button type="button" className={styles.header} onClick={() => setIsExpanded(!isExpanded)}>
        <div className={styles.info}>
          <span className={styles.label}>{translation.label}</span>
          <span className={styles.description}>{translation.description}</span>
          <code className={styles.key}>{definition.key}</code>
        </div>
        <div className={styles.control}>
          <span className={styles.summary}>{summary}</span>
          <ExpandIcon isExpanded={isExpanded} />
        </div>
      </button>

      {isExpanded && (
        <div className={styles.content}>
          <div className={styles.fieldRow}>
            <label className={styles.fieldLabel}>Command</label>
            <input
              type="text"
              className={styles.commandInput}
              value={value?.command ?? ""}
              onChange={(e) => handleCommandChange(e.target.value)}
              placeholder="~/.claude/statusline.sh"
              disabled={disabled}
            />
          </div>

          {hasPadding && (
            <div className={styles.fieldRow}>
              <label className={styles.fieldLabel}>Padding</label>
              <input
                type="number"
                className={styles.numberInput}
                value={value?.padding ?? ""}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v === "") {
                    handlePaddingChange(null);
                  } else {
                    handlePaddingChange(parseInt(v, 10));
                  }
                }}
                min={0}
                disabled={disabled || !value?.command}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function formatSummary(value: CommandObjectValue | undefined): string {
  if (!value?.command) {
    return "not configured";
  }
  return "configured";
}

function ExpandIcon({ isExpanded }: { isExpanded: boolean }) {
  return (
    <svg
      className={`${styles.expandIcon} ${isExpanded ? styles.rotated : ""}`}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
