/**
 * 設定ドキュメント - 単一スコープの設定値を保持
 */

import type { ConfigScope } from "@/settings-schema/config-scope.ts";

/**
 * JSON 設定の値型
 */
export type SettingsJsonValue =
  | string
  | number
  | boolean
  | null
  | SettingsJsonValue[]
  | { [key: string]: SettingsJsonValue };

/**
 * 設定ドキュメントの型
 */
export type SettingsDocument = {
  readonly scope: ConfigScope;
  readonly values: Readonly<Record<string, SettingsJsonValue>>;
  readonly isDirty: boolean;
};

/**
 * 空のドキュメントを作成
 */
export function createEmptyDocument(scope: ConfigScope): SettingsDocument {
  return {
    scope,
    values: {},
    isDirty: false,
  };
}

/**
 * JSON からドキュメントを作成
 */
export function createDocument(scope: ConfigScope, values: Record<string, SettingsJsonValue>): SettingsDocument {
  return {
    scope,
    values,
    isDirty: false,
  };
}

/**
 * ドキュメントの値を更新
 */
export function updateDocumentValue(doc: SettingsDocument, key: string, value: SettingsJsonValue): SettingsDocument {
  return {
    ...doc,
    values: {
      ...doc.values,
      [key]: value,
    },
    isDirty: true,
  };
}

/**
 * ドキュメントから値を削除
 */
export function removeDocumentValue(doc: SettingsDocument, key: string): SettingsDocument {
  const { [key]: _removed, ...rest } = doc.values;
  void _removed;
  return {
    ...doc,
    values: rest,
    isDirty: true,
  };
}

/**
 * ドキュメントのダーティフラグをクリア
 */
export function markDocumentClean(doc: SettingsDocument): SettingsDocument {
  return {
    ...doc,
    isDirty: false,
  };
}

/**
 * ネストされたキーで値を取得
 * 例: "permissions.allow" → values.permissions.allow
 */
export function getNestedValue(doc: SettingsDocument, key: string): SettingsJsonValue | undefined {
  const parts = key.split(".");
  let current: SettingsJsonValue | undefined = doc.values;

  for (const part of parts) {
    if (current === null || current === undefined) {
      return undefined;
    }
    if (typeof current !== "object" || Array.isArray(current)) {
      return undefined;
    }
    current = current[part];
  }

  return current;
}

/**
 * ネストされたキーで値を設定
 */
export function setNestedValue(doc: SettingsDocument, key: string, value: SettingsJsonValue): SettingsDocument {
  const parts = key.split(".");
  if (parts.length === 1) {
    return updateDocumentValue(doc, key, value);
  }

  const newValues = deepClone(doc.values) as Record<string, SettingsJsonValue>;
  let current: Record<string, SettingsJsonValue> = newValues;

  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i]!;
    if (!(part in current) || typeof current[part] !== "object" || current[part] === null) {
      current[part] = {};
    }
    current = current[part] as Record<string, SettingsJsonValue>;
  }

  const lastPart = parts[parts.length - 1]!;
  current[lastPart] = value;

  return {
    ...doc,
    values: newValues,
    isDirty: true,
  };
}

function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)) as T;
}
