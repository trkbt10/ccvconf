/**
 * 設定リストコンポーネント
 *
 * 設定の種類に応じて適切なエディタを選択して表示
 * - カテゴリがほぼリストで占められている場合: リストを展開表示
 * - 混在カテゴリの場合: リストは折りたたみ可能
 */

import type { SettingCategory } from "@/settings-schema/category.ts";
import type { ConfigScope } from "@/settings-schema/config-scope.ts";
import type { SettingDefinition } from "@/settings-schema/setting-definition.ts";
import type { SettingValueType } from "@/settings-schema/value-type.ts";
import { settingsRegistry } from "@/settings-schema/registry.ts";
import { useTranslations } from "@/i18n/index.ts";
import { InlineSettingEditor } from "./InlineSettingEditor.tsx";
import { ListSettingEditor } from "./ListSettingEditor.tsx";
import { ExpandableListSettingEditor } from "./ExpandableListSettingEditor.tsx";
import styles from "./SettingsList.module.css";

type SettingsListProps = {
  category: SettingCategory;
  scope: ConfigScope;
};

export function SettingsList({ category, scope }: SettingsListProps) {
  const t = useTranslations();

  const settingsInCategory = settingsRegistry.getByCategory(category);
  const settingsForScope = settingsInCategory.filter((def) => def.scopes.includes(scope));

  if (settingsForScope.length === 0) {
    return (
      <div className={styles.empty}>
        <p>{t.ui.noSettings}</p>
      </div>
    );
  }

  // カテゴリがリスト主体かどうかを判定
  const listSettingsCount = settingsForScope.filter((def) => isListType(def.valueType)).length;
  const isListHeavyCategory = listSettingsCount > 0 && listSettingsCount / settingsForScope.length >= 0.7;

  return (
    <div className={styles.container}>
      <div className={styles.list}>
        {settingsForScope.map((definition) => (
          <SettingEditor key={definition.key} definition={definition} expandListsByDefault={isListHeavyCategory} />
        ))}
      </div>
    </div>
  );
}

type SettingEditorProps = {
  definition: SettingDefinition;
  expandListsByDefault: boolean;
};

function SettingEditor({ definition, expandListsByDefault }: SettingEditorProps) {
  if (!isListType(definition.valueType)) {
    return <InlineSettingEditor definition={definition} />;
  }

  // リスト主体のカテゴリ: 常に展開
  if (expandListsByDefault) {
    return <ListSettingEditor definition={definition} />;
  }

  // 混在カテゴリ: 折りたたみ可能
  return <ExpandableListSettingEditor definition={definition} />;
}

/**
 * リスト型かどうかを判定
 */
function isListType(valueType: SettingValueType): boolean {
  return (
    valueType.kind === "hooks" ||
    valueType.kind === "key-value" ||
    valueType.kind === "key-boolean" ||
    valueType.kind === "permission-rules" ||
    valueType.kind === "array"
  );
}
