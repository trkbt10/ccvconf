/**
 * 統合 Permissions エディタ
 *
 * allow/ask/deny の3配列をフラット化して単一リストとして編集
 * - フォームと表示で同一レイアウト
 * - 各行: Permission | Tool | Prompt | Path | Actions
 */

import { useMemo, useCallback } from "react";
import type { PermissionRule } from "@/settings-schema/value-type.ts";
import { RichSelect, type RichSelectOption } from "./RichSelect";
import { TOOL_OPTIONS } from "./rich-select-options";
import {
  flattenPermissions,
  unflattenPermissions,
  updateRule,
  removeRule,
  addRule,
  type FlatPermissionRule,
  type PermissionType,
} from "./permission-utils";
import styles from "./UnifiedPermissionsEditor.module.css";

type UnifiedPermissionsEditorProps = {
  allow: readonly PermissionRule[];
  ask: readonly PermissionRule[];
  deny: readonly PermissionRule[];
  onChangeAllow: (rules: PermissionRule[]) => void;
  onChangeAsk: (rules: PermissionRule[]) => void;
  onChangeDeny: (rules: PermissionRule[]) => void;
  disabled?: boolean;
};

/**
 * Permission タイプ選択用オプション
 */
const PERMISSION_OPTIONS: readonly RichSelectOption<PermissionType>[] = [
  { value: "deny", label: "Deny", description: "常に拒否（最優先）" },
  { value: "ask", label: "Ask", description: "実行前に確認" },
  { value: "allow", label: "Allow", description: "確認なしで許可" },
];

export function UnifiedPermissionsEditor({
  allow,
  ask,
  deny,
  onChangeAllow,
  onChangeAsk,
  onChangeDeny,
  disabled = false,
}: UnifiedPermissionsEditorProps) {
  // フラット化されたルールリスト
  const flatRules = useMemo(() => flattenPermissions(allow, ask, deny), [allow, ask, deny]);

  // 変更を元の3配列に分解して通知
  const handleChange = useCallback(
    (newRules: FlatPermissionRule[]) => {
      const { allow: newAllow, ask: newAsk, deny: newDeny } = unflattenPermissions(newRules);
      onChangeAllow(newAllow);
      onChangeAsk(newAsk);
      onChangeDeny(newDeny);
    },
    [onChangeAllow, onChangeAsk, onChangeDeny]
  );

  // フィールド更新
  const handleFieldChange = useCallback(
    (id: string, field: keyof FlatPermissionRule, value: string) => {
      const newRules = updateRule(flatRules, id, { [field]: value || undefined });
      handleChange(newRules);
    },
    [flatRules, handleChange]
  );

  // ルール削除
  const handleRemove = useCallback(
    (id: string) => {
      if (disabled) {
        return;
      }
      const newRules = removeRule(flatRules, id);
      handleChange(newRules);
    },
    [flatRules, handleChange, disabled]
  );

  // ルール追加
  const handleAdd = useCallback(() => {
    if (disabled) {
      return;
    }
    const newRules = addRule(flatRules, "Bash", "ask");
    handleChange(newRules);
  }, [flatRules, handleChange, disabled]);

  return (
    <div className={styles.container}>
      {/* ヘッダー */}
      <div className={styles.header}>
        <span className={styles.headerCell}>Permission</span>
        <span className={styles.headerCell}>Tool</span>
        <span className={styles.headerCell}>Prompt</span>
        <span className={styles.headerCell}>Path</span>
        <span className={styles.headerActions} />
      </div>

      {/* ルールリスト */}
      {flatRules.length > 0 && (
        <div className={styles.list}>
          {flatRules.map((rule) => (
            <div key={rule.id} className={`${styles.row} ${styles[rule.permission]}`}>
              <div className={styles.cell}>
                <RichSelect
                  id={`permission-${rule.id}`}
                  value={rule.permission}
                  options={PERMISSION_OPTIONS}
                  onChange={(v) => handleFieldChange(rule.id, "permission", v)}
                  disabled={disabled}
                  width="full"
                />
              </div>
              <div className={styles.cell}>
                <RichSelect
                  id={`tool-${rule.id}`}
                  value={rule.tool}
                  options={TOOL_OPTIONS}
                  onChange={(v) => handleFieldChange(rule.id, "tool", v)}
                  disabled={disabled}
                  width="full"
                />
              </div>
              <div className={styles.cell}>
                <input
                  type="text"
                  className={styles.input}
                  value={rule.prompt ?? ""}
                  onChange={(e) => handleFieldChange(rule.id, "prompt", e.target.value)}
                  placeholder="npm test, curl *"
                  disabled={disabled}
                />
              </div>
              <div className={styles.cell}>
                <input
                  type="text"
                  className={styles.input}
                  value={rule.path ?? ""}
                  onChange={(e) => handleFieldChange(rule.id, "path", e.target.value)}
                  placeholder="./.env, ./secrets/**"
                  disabled={disabled}
                />
              </div>
              <div className={styles.cellActions}>
                <button
                  type="button"
                  className={styles.removeButton}
                  onClick={() => handleRemove(rule.id)}
                  disabled={disabled}
                  aria-label="Remove rule"
                >
                  <RemoveIcon />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {flatRules.length === 0 && (
        <div className={styles.emptyRow}>
          <span className={styles.emptyMessage}>No rules defined. Click "Add Rule" to create one.</span>
        </div>
      )}

      <button type="button" className={styles.addButton} onClick={handleAdd} disabled={disabled}>
        + Add Rule
      </button>
    </div>
  );
}

function RemoveIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3.5 3.5L10.5 10.5M3.5 10.5L10.5 3.5" strokeLinecap="round" />
    </svg>
  );
}
