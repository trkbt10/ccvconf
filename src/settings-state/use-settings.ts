/**
 * 設定を操作するカスタムフック
 */

import { useMemo } from "react";
import { CONFIG_SCOPES, type ConfigScope } from "@/settings-schema/config-scope.ts";
import { settingsRegistry } from "@/settings-schema/registry.ts";
import type { SettingValueType } from "@/settings-schema/value-type.ts";
import { useSettingsContext, useSettingsActions } from "./settings-context.tsx";
import { getNestedValue, type SettingsJsonValue } from "./settings-document.ts";
import { type SettingValue, fromDefault, fromScope } from "./setting-value.ts";

/**
 * 設定値を取得（優先度を考慮して解決）
 */
export function useSettingValue(key: string): SettingValue<SettingsJsonValue | undefined> {
  const { state } = useSettingsContext();

  return useMemo(() => {
    // 優先度順にスコープをチェック（高い順: managed > local > project > user）
    const sortedScopes = [...CONFIG_SCOPES].sort((a, b) => b.priority - a.priority);

    for (const scopeInfo of sortedScopes) {
      const doc = state.documents[scopeInfo.scope];
      const value = getNestedValue(doc, key);
      if (value !== undefined) {
        // 他のスコープでも定義されているかチェック
        const hasOtherDefinition = sortedScopes.some((other) => {
          if (other.scope === scopeInfo.scope) {
            return false;
          }
          const otherDoc = state.documents[other.scope];
          return getNestedValue(otherDoc, key) !== undefined;
        });

        return fromScope(value, scopeInfo.scope, hasOtherDefinition);
      }
    }

    // デフォルト値を取得
    const definition = settingsRegistry.getByKey(key);
    if (definition) {
      const defaultValue = getDefaultValue(definition.valueType);
      if (defaultValue !== undefined) {
        return fromDefault(defaultValue);
      }
    }

    return fromDefault(undefined);
  }, [state.documents, key]);
}

/**
 * 特定スコープの設定値を取得
 */
export function useScopedSettingValue(key: string, scope: ConfigScope): SettingsJsonValue | undefined {
  const { state } = useSettingsContext();

  return useMemo(() => {
    const doc = state.documents[scope];
    return getNestedValue(doc, key);
  }, [state.documents, scope, key]);
}

/**
 * アクティブスコープの設定値を更新
 */
export function useSetSettingValue() {
  const { state } = useSettingsContext();
  const actions = useSettingsActions();

  return useMemo(
    () => ({
      setValue(key: string, value: SettingsJsonValue) {
        actions.setValue(state.activeScope, key, value);
      },

      removeValue(key: string) {
        actions.removeValue(state.activeScope, key);
      },

      setValueInScope(scope: ConfigScope, key: string, value: SettingsJsonValue) {
        actions.setValue(scope, key, value);
      },

      removeValueFromScope(scope: ConfigScope, key: string) {
        actions.removeValue(scope, key);
      },
    }),
    [state.activeScope, actions]
  );
}

/**
 * 現在のアクティブスコープ
 */
export function useActiveScope(): ConfigScope {
  const { state } = useSettingsContext();
  return state.activeScope;
}

/**
 * ドキュメントのダーティ状態
 */
export function useDocumentDirtyState(): Record<ConfigScope, boolean> {
  const { state } = useSettingsContext();

  return useMemo(
    () => ({
      managed: state.documents.managed.isDirty,
      user: state.documents.user.isDirty,
      project: state.documents.project.isDirty,
      local: state.documents.local.isDirty,
    }),
    [state.documents]
  );
}

/**
 * 型定義からデフォルト値を取得
 */
function getDefaultValue(valueType: SettingValueType): SettingsJsonValue | undefined {
  switch (valueType.kind) {
    case "string":
      return valueType.default;
    case "boolean":
      return valueType.default;
    case "number":
      return valueType.default;
    case "enum":
      return valueType.default;
    case "array":
      return [];
    case "object":
      return {};
    case "permission-rules":
      return [];
    case "hooks":
      return [];
    case "key-value":
      return {};
    default:
      return undefined;
  }
}
