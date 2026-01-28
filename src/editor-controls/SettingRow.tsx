/**
 * 設定行コンポーネント
 *
 * - ダブルクリック不要、常に入力可能
 * - コンパクトなレイアウト: タイトル + 説明 / キー + 値
 * - Boolean は Switch、Enum は datalist 風
 */

import { useState } from "react";
import type { SettingDefinition } from "@/settings-schema/setting-definition.ts";
import type { SettingValueType, EnumValueType } from "@/settings-schema/value-type.ts";
import { useSettingValue, useSetSettingValue } from "@/settings-state/use-settings.ts";
import type { SettingsJsonValue } from "@/settings-state/settings-document.ts";
import { useSettingTranslation } from "@/i18n/index.ts";
import { Label, Text, Code } from "@/components/typography/index.ts";
import {
  StringListEditor,
  KeyValueListEditor,
  PermissionRuleListEditor,
  HooksListEditor,
  type HookConfig,
} from "./ListEditor.tsx";
import styles from "./SettingRow.module.css";

type SettingRowProps = {
  definition: SettingDefinition;
};

export function SettingRow({ definition }: SettingRowProps) {
  const settingValue = useSettingValue(definition.key);
  const { setValue } = useSetSettingValue();
  const [isExpanded, setIsExpanded] = useState(false);
  const translation = useSettingTranslation(definition.key);

  const isComplexType = isComplex(definition.valueType);
  const isListPrimary = isListPrimaryType(definition.valueType);
  const disabled = settingValue.source === "managed";

  const handleValueChange = (newValue: SettingsJsonValue) => {
    setValue(definition.key, newValue);
  };

  // List-primary settings: show list directly without expand/collapse
  if (isListPrimary) {
    return (
      <div className={styles.listContainer}>
        <div className={styles.listHeader}>
          <Label size="sm" weight="medium" className={styles.listTitle}>
            {translation.label}
          </Label>
          <Text size="xs" color="secondary" as="span" className={styles.listDescription}>
            {translation.description}
          </Text>
          <Code size="xs" className={styles.listKey}>
            {definition.key}
          </Code>
        </div>
        <div className={styles.listContent}>
          <ComplexEditor
            definition={definition}
            value={settingValue.value}
            onChange={handleValueChange}
            disabled={disabled}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.container} ${isExpanded ? styles.expanded : ""}`}>
      <div className={styles.row} onClick={isComplexType ? () => setIsExpanded(!isExpanded) : undefined}>
        <div className={styles.info}>
          <div className={styles.header}>
            <Label size="sm" weight="medium" className={styles.title}>
              {translation.label}
            </Label>
            <Text size="xs" color="secondary" as="span" className={styles.description}>
              {translation.description}
            </Text>
          </div>
          <Code size="xs" className={styles.key}>
            {definition.key}
          </Code>
        </div>
        <div className={styles.control}>
          {isComplexType ? (
            <>
              <Code size="xs" className={styles.summary}>
                {formatSummary(settingValue.value, definition.valueType)}
              </Code>
              <ExpandIcon isExpanded={isExpanded} />
            </>
          ) : (
            <ValueInput
              value={settingValue.value}
              valueType={definition.valueType}
              onChange={handleValueChange}
              disabled={disabled}
            />
          )}
        </div>
      </div>

      {isExpanded && isComplexType && (
        <div className={styles.expandedContent}>
          <ComplexEditor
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

function isComplex(valueType: SettingValueType): boolean {
  return (
    valueType.kind === "array" ||
    valueType.kind === "key-value" ||
    valueType.kind === "permission-rules" ||
    valueType.kind === "hooks" ||
    valueType.kind === "object"
  );
}

/**
 * List-primary types: these settings are primarily about list management
 * and should show the list editor directly without expand/collapse
 */
function isListPrimaryType(valueType: SettingValueType): boolean {
  return (
    valueType.kind === "hooks" ||
    valueType.kind === "key-value" ||
    valueType.kind === "permission-rules" ||
    valueType.kind === "array"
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

type ValueInputProps = {
  value: unknown;
  valueType: SettingValueType;
  onChange: (value: SettingsJsonValue) => void;
  disabled: boolean;
};

function ValueInput({ value, valueType, onChange, disabled }: ValueInputProps) {
  if (valueType.kind === "boolean") {
    return <SwitchInput checked={Boolean(value)} onChange={onChange} disabled={disabled} />;
  }

  if (valueType.kind === "enum") {
    return <EnumSelect value={String(value ?? "")} valueType={valueType} onChange={onChange} disabled={disabled} />;
  }

  if (valueType.kind === "number") {
    return (
      <NumberInput value={value as number | undefined} valueType={valueType} onChange={onChange} disabled={disabled} />
    );
  }

  // String input
  return (
    <input
      type="text"
      className={styles.textInput}
      value={String(value ?? "")}
      onChange={(e) => onChange(e.target.value || null)}
      placeholder={valueType.kind === "string" ? valueType.placeholder : undefined}
      disabled={disabled}
    />
  );
}

type SwitchInputProps = {
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled: boolean;
};

function SwitchInput({ checked, onChange, disabled }: SwitchInputProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`${styles.switch} ${checked ? styles.switchOn : ""}`}
      onClick={() => onChange(!checked)}
      disabled={disabled}
    >
      <span className={styles.switchThumb} />
    </button>
  );
}

type EnumSelectProps = {
  value: string;
  valueType: EnumValueType;
  onChange: (value: string) => void;
  disabled: boolean;
};

function EnumSelect({ value, valueType, onChange, disabled }: EnumSelectProps) {
  return (
    <select className={styles.enumSelect} value={value} onChange={(e) => onChange(e.target.value)} disabled={disabled}>
      <option value="">—</option>
      {valueType.options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}

type NumberInputProps = {
  value: number | undefined;
  valueType: SettingValueType & { kind: "number" };
  onChange: (value: SettingsJsonValue) => void;
  disabled: boolean;
};

function NumberInput({ value, valueType, onChange, disabled }: NumberInputProps) {
  return (
    <input
      type="number"
      className={styles.numberInput}
      value={value ?? ""}
      onChange={(e) => {
        const v = e.target.value;
        if (v === "") {
          onChange(null);
        } else {
          onChange(parseFloat(v));
        }
      }}
      min={valueType.min}
      max={valueType.max}
      step={valueType.step}
      disabled={disabled}
    />
  );
}

type ComplexEditorProps = {
  definition: SettingDefinition;
  value: unknown;
  onChange: (value: SettingsJsonValue) => void;
  disabled: boolean;
};

function ComplexEditor({ definition, value, onChange, disabled }: ComplexEditorProps) {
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
