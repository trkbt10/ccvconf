/**
 * インライン設定エディタ
 *
 * 単純な値の設定用（string, number, boolean, enum）
 * 横並びレイアウト: 左に情報、右に入力コントロール
 */

import type { SettingDefinition } from "@/settings-schema/setting-definition.ts";
import type { SettingValueType, EnumValueType } from "@/settings-schema/value-type.ts";
import { useSettingValue, useSetSettingValue } from "@/settings-state/use-settings.ts";
import type { SettingsJsonValue } from "@/settings-state/settings-document.ts";
import { useSettingTranslation } from "@/i18n/index.ts";
import { Label, Text, Code } from "@/components/typography/index.ts";
import styles from "./InlineSettingEditor.module.css";

type InlineSettingEditorProps = {
  definition: SettingDefinition;
};

export function InlineSettingEditor({ definition }: InlineSettingEditorProps) {
  const settingValue = useSettingValue(definition.key);
  const { setValue } = useSetSettingValue();
  const translation = useSettingTranslation(definition.key);

  const disabled = settingValue.source === "managed";

  const handleValueChange = (newValue: SettingsJsonValue) => {
    setValue(definition.key, newValue);
  };

  return (
    <div className={styles.container}>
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
        <ValueInput
          value={settingValue.value}
          valueType={definition.valueType}
          onChange={handleValueChange}
          disabled={disabled}
        />
      </div>
    </div>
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
