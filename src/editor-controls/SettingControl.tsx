/**
 * 設定コントロールの振り分けコンポーネント
 */

import type { SettingDefinition } from "@/settings-schema/setting-definition.ts";
import type { SettingValueType, PermissionRule, HookConfig } from "@/settings-schema/value-type.ts";
import { useSettingValue, useSetSettingValue } from "@/settings-state/use-settings.ts";
import type { SettingsJsonValue } from "@/settings-state/settings-document.ts";
import { ControlWrapper } from "./ControlWrapper.tsx";
import { StringControl } from "./StringControl.tsx";
import { BooleanControl } from "./BooleanControl.tsx";
import { NumberControl } from "./NumberControl.tsx";
import { EnumControl } from "./EnumControl.tsx";
import { ArrayControl } from "./ArrayControl.tsx";
import { KeyValueControl } from "./KeyValueControl.tsx";
import { PermissionRulesControl } from "./PermissionRulesControl.tsx";
import { HooksControl } from "./HooksControl.tsx";

type SettingControlProps = {
  definition: SettingDefinition;
  disabled?: boolean;
};

export function SettingControl({ definition, disabled = false }: SettingControlProps) {
  const settingValue = useSettingValue(definition.key);
  const { setValue } = useSetSettingValue();

  const handleChange = (value: SettingsJsonValue) => {
    setValue(definition.key, value);
  };

  const controlDisabled = disabled || settingValue.source === "managed";

  return (
    <ControlWrapper
      label={definition.label}
      description={definition.description}
      settingKey={definition.key}
      source={settingValue.source}
      isOverridden={settingValue.isOverridden}
      example={definition.example}
    >
      {renderControl(definition.key, definition.valueType, settingValue.value, handleChange, controlDisabled)}
    </ControlWrapper>
  );
}

function renderControl(
  key: string,
  valueType: SettingValueType,
  value: unknown,
  onChange: (value: SettingsJsonValue) => void,
  disabled: boolean
) {
  switch (valueType.kind) {
    case "string":
      return (
        <StringControl
          id={key}
          value={typeof value === "string" ? value : (valueType.default ?? "")}
          valueType={valueType}
          onChange={onChange}
          disabled={disabled}
        />
      );

    case "boolean":
      return (
        <BooleanControl
          id={key}
          value={typeof value === "boolean" ? value : (valueType.default ?? false)}
          onChange={onChange}
          disabled={disabled}
        />
      );

    case "number":
      return (
        <NumberControl
          id={key}
          value={typeof value === "number" ? value : (valueType.default ?? 0)}
          valueType={valueType}
          onChange={onChange}
          disabled={disabled}
        />
      );

    case "enum":
      return (
        <EnumControl
          id={key}
          value={
            typeof value === "string" && valueType.options.includes(value)
              ? value
              : (valueType.default ?? valueType.options[0] ?? "")
          }
          valueType={valueType}
          onChange={onChange}
          disabled={disabled}
        />
      );

    case "array":
      return (
        <ArrayControl
          id={key}
          value={Array.isArray(value) ? (value as string[]) : []}
          valueType={valueType}
          onChange={onChange}
          disabled={disabled}
        />
      );

    case "key-value":
      return (
        <KeyValueControl
          id={key}
          value={isRecord(value) ? (value as Record<string, string>) : {}}
          valueType={valueType}
          onChange={onChange}
          disabled={disabled}
        />
      );

    case "permission-rules":
      return (
        <PermissionRulesControl
          id={key}
          value={Array.isArray(value) ? (value as PermissionRule[]) : []}
          onChange={onChange}
          disabled={disabled}
        />
      );

    case "hooks":
      return (
        <HooksControl
          id={key}
          value={Array.isArray(value) ? (value as HookConfig[]) : []}
          onChange={onChange}
          disabled={disabled}
        />
      );

    case "object":
      // オブジェクト型は JSON として表示（将来的に個別プロパティエディタを追加可能）
      return (
        <pre style={{ margin: 0, fontSize: "12px", color: "#a0a0a0" }}>{JSON.stringify(value ?? {}, null, 2)}</pre>
      );

    default:
      return <span>Unsupported type</span>;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
