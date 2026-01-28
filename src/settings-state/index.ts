/**
 * 設定状態管理モジュールのエントリポイント
 */

export type { SettingValue } from "./setting-value.ts";
export { createSettingValue, fromDefault, fromScope } from "./setting-value.ts";

export type { SettingsJsonValue, SettingsDocument } from "./settings-document.ts";
export {
  createEmptyDocument,
  createDocument,
  updateDocumentValue,
  removeDocumentValue,
  markDocumentClean,
  getNestedValue,
  setNestedValue,
} from "./settings-document.ts";

export type { SettingsState, SettingsAction } from "./settings-reducer.ts";
export { settingsReducer, createInitialState } from "./settings-reducer.ts";

export { SettingsProvider, useSettingsContext, useSettingsActions } from "./settings-context.tsx";

export {
  useSettingValue,
  useScopedSettingValue,
  useSetSettingValue,
  useActiveScope,
  useDocumentDirtyState,
} from "./use-settings.ts";
