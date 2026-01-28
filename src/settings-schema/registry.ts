/**
 * 設定スキーマレジストリ
 *
 * すべての設定定義を管理し、検索・フィルタリング機能を提供
 */

import type { SettingCategory } from "./category.ts";
import type { ConfigScope } from "./config-scope.ts";
import type { SettingDefinition } from "./setting-definition.ts";
import { allSettings, type AllSettingKeys } from "./definitions/index.ts";

export type SettingRegistry = {
  readonly definitions: ReadonlyMap<string, SettingDefinition>;
  getByKey(key: string): SettingDefinition | undefined;
  getByCategory(category: SettingCategory): SettingDefinition[];
  getByScope(scope: ConfigScope): SettingDefinition[];
  getAllKeys(): string[];
  getAllDefinitions(): SettingDefinition[];
};

function createRegistry(settings: Record<string, SettingDefinition>): SettingRegistry {
  const definitions = new Map<string, SettingDefinition>(Object.entries(settings));

  return {
    definitions,

    getByKey(key: string): SettingDefinition | undefined {
      return definitions.get(key);
    },

    getByCategory(category: SettingCategory): SettingDefinition[] {
      return Array.from(definitions.values()).filter((def) => def.category === category);
    },

    getByScope(scope: ConfigScope): SettingDefinition[] {
      return Array.from(definitions.values()).filter((def) => def.scopes.includes(scope));
    },

    getAllKeys(): string[] {
      return Array.from(definitions.keys());
    },

    getAllDefinitions(): SettingDefinition[] {
      return Array.from(definitions.values());
    },
  };
}

/**
 * グローバルな設定レジストリ
 */
export const settingsRegistry: SettingRegistry = createRegistry(allSettings);

/**
 * 設定キーの型安全なアクセサ
 */
export function getSettingDefinition(key: AllSettingKeys): SettingDefinition {
  const def = settingsRegistry.getByKey(key);
  if (!def) {
    throw new Error(`Setting not found: ${key}`);
  }
  return def;
}
