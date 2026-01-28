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
import type { SettingValueType, PermissionRule } from "@/settings-schema/value-type.ts";
import { parsePermissionRules, serializePermissionRules } from "@/settings-serializer/permission-parser.ts";
import { settingsRegistry } from "@/settings-schema/registry.ts";
import { useTranslations, useSettingTranslation } from "@/i18n/index.ts";
import { useSettingValue, useSetSettingValue } from "@/settings-state/use-settings.ts";
import { InlineSettingEditor } from "./InlineSettingEditor.tsx";
import { ListSettingEditor } from "./ListSettingEditor.tsx";
import { ExpandableListSettingEditor } from "./ExpandableListSettingEditor.tsx";
import { CommandObjectSettingEditor } from "./CommandObjectSettingEditor.tsx";
import { UnifiedPermissionsEditor } from "./UnifiedPermissionsEditor.tsx";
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

  // hooks カテゴリは特別扱い: disableAllHooks を上に、hooks を下に
  if (category === "hooks") {
    const disableAllHooks = settingsForScope.find((def) => def.key === "disableAllHooks");
    const hooksSetting = settingsForScope.find((def) => def.key === "hooks");
    const otherSettings = settingsForScope.filter((def) => def.key !== "disableAllHooks" && def.key !== "hooks");

    return (
      <div className={styles.container}>
        <div className={styles.list}>
          {/* 全フック無効化フラグを上に */}
          {disableAllHooks && <SettingEditor definition={disableAllHooks} expandListsByDefault={false} />}

          {/* その他の設定 */}
          {otherSettings.map((definition) => (
            <SettingEditor key={definition.key} definition={definition} expandListsByDefault={true} />
          ))}

          {/* hooks リストを下に（常に展開） */}
          {hooksSetting && <ListSettingEditor definition={hooksSetting} />}
        </div>
      </div>
    );
  }

  // permissions カテゴリは特別扱い: allow/ask/deny を統合エディタで表示
  if (category === "permissions") {
    const permissionRuleKeys = ["permissions.allow", "permissions.ask", "permissions.deny"];
    const otherSettings = settingsForScope.filter((def) => !permissionRuleKeys.includes(def.key));

    return (
      <div className={styles.container}>
        <div className={styles.list}>
          {/* defaultMode を上に */}
          {otherSettings
            .filter((def) => def.key === "permissions.defaultMode")
            .map((definition) => (
              <SettingEditor key={definition.key} definition={definition} expandListsByDefault={false} />
            ))}

          {/* 統合 Permission Rules エディタ */}
          <PermissionRulesSection />

          {/* additionalDirectories など他の設定 */}
          {otherSettings
            .filter((def) => def.key !== "permissions.defaultMode")
            .map((definition) => (
              <SettingEditor key={definition.key} definition={definition} expandListsByDefault={true} />
            ))}
        </div>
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
  if (isCommandObjectType(definition.valueType)) {
    return <CommandObjectSettingEditor definition={definition} />;
  }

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

/**
 * コマンドオブジェクト型かどうかを判定
 */
function isCommandObjectType(valueType: SettingValueType): boolean {
  return valueType.kind === "command-object";
}

/**
 * 統合 Permission Rules セクション
 * allow/ask/deny を単一のリストとして編集
 */
function PermissionRulesSection() {
  const allowValue = useSettingValue("permissions.allow");
  const askValue = useSettingValue("permissions.ask");
  const denyValue = useSettingValue("permissions.deny");
  const { setValue } = useSetSettingValue();
  const translation = useSettingTranslation("permissions.allow");

  // managed スコープからの値がある場合は disabled
  const disabled = allowValue.source === "managed" || askValue.source === "managed" || denyValue.source === "managed";

  // 文字列配列を PermissionRule 配列にパース（Claude Code の設定ファイル形式に対応）
  const allow = parsePermissionRules(allowValue.value);
  const ask = parsePermissionRules(askValue.value);
  const deny = parsePermissionRules(denyValue.value);

  const handleChangeAllow = (rules: PermissionRule[]) => {
    // PermissionRule 配列を文字列配列にシリアライズして保存
    setValue("permissions.allow", serializePermissionRules(rules));
  };

  const handleChangeAsk = (rules: PermissionRule[]) => {
    setValue("permissions.ask", serializePermissionRules(rules));
  };

  const handleChangeDeny = (rules: PermissionRule[]) => {
    setValue("permissions.deny", serializePermissionRules(rules));
  };

  return (
    <div className={styles.permissionSection}>
      <div className={styles.permissionHeader}>
        <span className={styles.permissionTitle}>Permission Rules</span>
        <span className={styles.permissionDescription}>{translation.description}</span>
      </div>
      <UnifiedPermissionsEditor
        allow={allow}
        ask={ask}
        deny={deny}
        onChangeAllow={handleChangeAllow}
        onChangeAsk={handleChangeAsk}
        onChangeDeny={handleChangeDeny}
        disabled={disabled}
      />
    </div>
  );
}
