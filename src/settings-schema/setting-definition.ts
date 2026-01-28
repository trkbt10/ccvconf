/**
 * 設定項目の定義型
 */

import type { SettingCategory } from "./category.ts";
import type { ConfigScope } from "./config-scope.ts";
import type { SettingValueType } from "./value-type.ts";

export type SettingDefinition = {
  readonly key: string;
  readonly label: string;
  readonly description: string;
  readonly valueType: SettingValueType;
  readonly category: SettingCategory;
  readonly scopes: readonly ConfigScope[];
  readonly example?: string;
  readonly deprecated?: boolean;
  readonly since?: string;
  /** 公式ドキュメントへのリンク */
  readonly docUrl?: string;
};

/**
 * 設定定義を作成するヘルパー関数
 * 型推論を効かせるために使用
 */
export function defineSetting<T extends SettingValueType>(
  definition: Omit<SettingDefinition, "valueType"> & { valueType: T }
): SettingDefinition & { valueType: T } {
  return definition;
}

/**
 * 複数の設定定義をまとめて作成
 */
export function defineSettings<T extends Record<string, SettingDefinition>>(definitions: T): T {
  return definitions;
}
