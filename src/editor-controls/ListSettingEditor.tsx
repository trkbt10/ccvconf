/**
 * リスト設定エディタ
 *
 * リストが主体の設定用（hooks, key-value, permission-rules, array）
 * 縦並びレイアウト: 上にヘッダー、下にリストエディタ
 */

import type { SettingDefinition } from "@/settings-schema/setting-definition.ts";
import { useSettingValue, useSetSettingValue } from "@/settings-state/use-settings.ts";
import type { SettingsJsonValue } from "@/settings-state/settings-document.ts";
import { useSettingTranslation } from "@/i18n/index.ts";
import { Label, Text, Code } from "@/components/typography/index.ts";
import {
  StringListEditor,
  KeyValueListEditor,
  KeyBooleanListEditor,
  PermissionRuleListEditor,
  HooksListEditor,
  type HookConfig,
} from "./ListEditor.tsx";
import styles from "./ListSettingEditor.module.css";

type ListSettingEditorProps = {
  definition: SettingDefinition;
};

export function ListSettingEditor({ definition }: ListSettingEditorProps) {
  const settingValue = useSettingValue(definition.key);
  const { setValue } = useSetSettingValue();
  const translation = useSettingTranslation(definition.key);

  const disabled = settingValue.source === "managed";

  const handleValueChange = (newValue: SettingsJsonValue) => {
    setValue(definition.key, newValue);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Label size="sm" weight="medium" className={styles.title}>
          {translation.label}
        </Label>
        <Text size="xs" color="secondary" as="span" className={styles.description}>
          {translation.description}
        </Text>
        <Code size="xs" className={styles.key}>
          {definition.key}
        </Code>
      </div>
      <div className={styles.content}>
        <ListContent
          definition={definition}
          value={settingValue.value}
          onChange={handleValueChange}
          disabled={disabled}
        />
      </div>
    </div>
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
