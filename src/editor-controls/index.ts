/**
 * エディタコントロールモジュールのエントリポイント
 */

// 新しい共通コンポーネント
export {
  ListEditor,
  StringListEditor,
  KeyValueListEditor,
  KeyBooleanListEditor,
  PermissionRuleListEditor,
  HooksListEditor,
} from "./ListEditor.tsx";
export type { ListItem, HookConfig, HookCommand, HookMatcher } from "./ListEditor.tsx";
export { TableEditor, type TableColumn } from "./TableEditor.tsx";

export { InlineSettingEditor } from "./InlineSettingEditor.tsx";
export { ListSettingEditor } from "./ListSettingEditor.tsx";
export { ExpandableListSettingEditor } from "./ExpandableListSettingEditor.tsx";
export { CommandObjectSettingEditor } from "./CommandObjectSettingEditor.tsx";
export { SettingsList } from "./SettingsList.tsx";

// 新規コンポーネント
export { RichSelect, type RichSelectOption } from "./RichSelect.tsx";
export { GroupedSelect, type OptionGroup, type GroupedSelectOption } from "./GroupedSelect.tsx";
export { CodeEditor } from "./CodeEditor.tsx";
export { UnifiedPermissionsEditor } from "./UnifiedPermissionsEditor.tsx";
export {
  flattenPermissions,
  unflattenPermissions,
  type FlatPermissionRule,
  type PermissionType,
} from "./permission-utils.ts";

// Legacy (unused but kept for reference)
export { SettingRow } from "./SettingRow.tsx";

// Legacy exports (for backward compatibility)
export { ControlWrapper } from "./ControlWrapper.tsx";
export { StringControl } from "./StringControl.tsx";
export { BooleanControl } from "./BooleanControl.tsx";
export { NumberControl } from "./NumberControl.tsx";
export { EnumControl } from "./EnumControl.tsx";
export { ArrayControl } from "./ArrayControl.tsx";
export { KeyValueControl } from "./KeyValueControl.tsx";
export { PermissionRulesControl } from "./PermissionRulesControl.tsx";
export { HooksControl } from "./HooksControl.tsx";
export { SettingControl } from "./SettingControl.tsx";
