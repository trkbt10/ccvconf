/**
 * 折りたたみ可能なリスト設定エディタ
 *
 * 混在カテゴリ内のリスト設定用
 * クリックで展開/折りたたみ
 */

import { useState } from "react";
import type { SettingDefinition } from "@/settings-schema/setting-definition.ts";
import type { SettingValueType } from "@/settings-schema/value-type.ts";
import { useSettingValue, useSetSettingValue } from "@/settings-state/use-settings.ts";
import type { SettingsJsonValue } from "@/settings-state/settings-document.ts";
import { useSettingTranslation } from "@/i18n/index.ts";
import {
  StringListEditor,
  KeyValueListEditor,
  KeyBooleanListEditor,
  PermissionRuleListEditor,
  HooksListEditor,
  type HookConfig,
} from "./ListEditor.tsx";
import styles from "./ExpandableListSettingEditor.module.css";

type ExpandableListSettingEditorProps = {
  definition: SettingDefinition;
};

export function ExpandableListSettingEditor({ definition }: ExpandableListSettingEditorProps) {
  const settingValue = useSettingValue(definition.key);
  const { setValue } = useSetSettingValue();
  const translation = useSettingTranslation(definition.key);
  const [isExpanded, setIsExpanded] = useState(false);

  const disabled = settingValue.source === "managed";

  const handleValueChange = (newValue: SettingsJsonValue) => {
    setValue(definition.key, newValue);
  };

  const summary = formatSummary(settingValue.value, definition.valueType);

  return (
    <div className={`${styles.container} ${isExpanded ? styles.expanded : ""}`}>
      <button type="button" className={styles.header} onClick={() => setIsExpanded(!isExpanded)}>
        <div className={styles.info}>
          <div className={styles.titleRow}>
            <span className={styles.title}>{translation.label}</span>
            <span className={styles.description}>{translation.description}</span>
          </div>
          <span className={styles.key}>{definition.key}</span>
        </div>
        <div className={styles.control}>
          <span className={styles.summary}>{summary}</span>
          <ExpandIcon isExpanded={isExpanded} />
        </div>
      </button>

      {isExpanded && (
        <div className={styles.content}>
          <ListContent
            definition={definition}
            value={settingValue.value}
            onChange={handleValueChange}
            disabled={disabled}
          />
        </div>
      )}
    </div>
  );
}

function formatSummary(value: unknown, valueType: SettingValueType): string {
  if (value === undefined || value === null) {
    return "empty";
  }
  switch (valueType.kind) {
    case "array":
    case "permission-rules":
    case "hooks":
      return Array.isArray(value) ? `${value.length} items` : "empty";
    case "key-value":
    case "key-boolean":
    case "object":
      if (typeof value === "object" && value !== null) {
        return `${Object.keys(value).length} entries`;
      }
      return "empty";
    default:
      return "";
  }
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

type ListContentProps = {
  definition: SettingDefinition;
  value: unknown;
  onChange: (value: SettingsJsonValue) => void;
  disabled: boolean;
};

function ListContent({ definition, value, onChange, disabled }: ListContentProps) {
  const kind = definition.valueType.kind;

  if (kind === "array") {
    return (
      <StringListEditor
        items={Array.isArray(value) ? (value as string[]) : []}
        onChange={onChange}
        placeholder="Enter value..."
        disabled={disabled}
      />
    );
  }

  if (kind === "key-value") {
    return (
      <KeyValueListEditor
        entries={isRecord(value) ? (value as Record<string, string>) : {}}
        onChange={onChange}
        keyPlaceholder={definition.valueType.kind === "key-value" ? definition.valueType.keyPlaceholder : "Key"}
        valuePlaceholder={definition.valueType.kind === "key-value" ? definition.valueType.valuePlaceholder : "Value"}
        disabled={disabled}
      />
    );
  }

  if (kind === "key-boolean") {
    return (
      <KeyBooleanListEditor
        entries={isRecord(value) ? (value as Record<string, boolean>) : {}}
        onChange={onChange}
        keyPlaceholder={definition.valueType.kind === "key-boolean" ? definition.valueType.keyPlaceholder : "Key"}
        disabled={disabled}
      />
    );
  }

  if (kind === "permission-rules") {
    return (
      <PermissionRuleListEditor
        rules={Array.isArray(value) ? (value as { tool: string; prompt?: string }[]) : []}
        onChange={onChange}
        disabled={disabled}
      />
    );
  }

  if (kind === "hooks") {
    return (
      <HooksListEditor
        hooks={Array.isArray(value) ? (value as HookConfig[]) : []}
        onChange={onChange}
        disabled={disabled}
      />
    );
  }

  return null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
