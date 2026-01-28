/**
 * 設定値の型定義
 */

import type { ConfigScope } from "@/settings-schema/config-scope.ts";

/**
 * 単一の設定値とそのメタデータ
 */
export type SettingValue<T = unknown> = {
  readonly value: T;
  readonly source: ConfigScope | "default";
  readonly isOverridden: boolean;
};

/**
 * 設定値を作成
 */
export function createSettingValue<T>(
  value: T,
  source: ConfigScope | "default",
  isOverridden: boolean = false
): SettingValue<T> {
  return { value, source, isOverridden };
}

/**
 * デフォルト値から設定値を作成
 */
export function fromDefault<T>(value: T): SettingValue<T> {
  return createSettingValue(value, "default", false);
}

/**
 * スコープから設定値を作成
 */
export function fromScope<T>(value: T, scope: ConfigScope, isOverridden: boolean = false): SettingValue<T> {
  return createSettingValue(value, scope, isOverridden);
}
