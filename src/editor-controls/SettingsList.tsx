/**
 * 設定リストコンポーネント
 *
 * 設定の種類に応じて適切なエディタを選択して表示
 */

import type { SettingCategory } from "@/settings-schema/category.ts";
import type { ConfigScope } from "@/settings-schema/config-scope.ts";
import type { SettingDefinition } from "@/settings-schema/setting-definition.ts";
import type { SettingValueType } from "@/settings-schema/value-type.ts";
import { settingsRegistry } from "@/settings-schema/registry.ts";
import { useTranslations } from "@/i18n/index.ts";
import { InlineSettingEditor } from "./InlineSettingEditor.tsx";
import { ListSettingEditor } from "./ListSettingEditor.tsx";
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

  return (
    <div className={styles.container}>
      <div className={styles.list}>
        {settingsForScope.map((definition) => (
          <SettingEditor key={definition.key} definition={definition} />
        ))}
      </div>
    </div>
  );
}

type SettingEditorProps = {
  definition: SettingDefinition;
};

function SettingEditor({ definition }: SettingEditorProps) {
  if (isListPrimaryType(definition.valueType)) {
    return <ListSettingEditor definition={definition} />;
  }
  return <InlineSettingEditor definition={definition} />;
}

/**
 * リスト主体の型かどうかを判定
 */
function isListPrimaryType(valueType: SettingValueType): boolean {
  return (
    valueType.kind === "hooks" ||
    valueType.kind === "key-value" ||
    valueType.kind === "permission-rules" ||
    valueType.kind === "array"
  );
}
