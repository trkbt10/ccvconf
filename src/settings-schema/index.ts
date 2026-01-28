/**
 * 設定スキーマモジュールのエントリポイント
 */

export type {
  SettingValueType,
  StringValueType,
  BooleanValueType,
  NumberValueType,
  EnumValueType,
  ArrayValueType,
  ObjectValueType,
  PermissionRulesValueType,
  HooksValueType,
  KeyValueValueType,
  ValueFromType,
  PermissionRule,
  HookCommand,
  HookMatcher,
  HookConfig,
  HooksConfig,
} from "./value-type.ts";

export type { SettingCategory, CategoryInfo } from "./category.ts";
export { CATEGORIES, getCategoryInfo, getSortedCategories } from "./category.ts";

export type { ConfigScope, ConfigScopeInfo } from "./config-scope.ts";
export { CONFIG_SCOPES, getScopeInfo, getEditableScopes } from "./config-scope.ts";

export type { SettingDefinition } from "./setting-definition.ts";
export { defineSetting, defineSettings } from "./setting-definition.ts";

export type { SettingRegistry } from "./registry.ts";
export { settingsRegistry, getSettingDefinition } from "./registry.ts";

export { allSettings, type AllSettingKeys } from "./definitions/index.ts";
