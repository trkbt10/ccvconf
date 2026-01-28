/**
 * Hooks 設定コントロール
 *
 * - 階層化されたマッチャー選択（Tool / Event グループ）から直接追加
 * - shiki によるコマンドのシンタックスハイライト
 * - インライン編集
 */

import { useState } from "react";
import type { HookConfig, HookMatcher, HookCommand } from "@/settings-schema/value-type.ts";
import { GroupedSelect, type OptionGroup } from "./GroupedSelect";
import { CodeEditor } from "./CodeEditor";
import styles from "./HooksControl.module.css";

type HooksControlProps = {
  id: string;
  value: readonly HookConfig[];
  onChange: (value: HookConfig[]) => void;
  disabled?: boolean;
};

/**
 * マッチャー選択用のグループ化されたオプション
 */
const MATCHER_OPTIONS: readonly OptionGroup<string>[] = [
  {
    label: "Tools",
    options: [
      { value: "tool:Bash", label: "Bash", description: "シェルコマンドを実行" },
      { value: "tool:Read", label: "Read", description: "ファイルの内容を読み取る" },
      { value: "tool:Write", label: "Write", description: "ファイルを作成・上書き" },
      { value: "tool:Edit", label: "Edit", description: "ファイルを部分編集" },
      { value: "tool:Glob", label: "Glob", description: "パターンでファイルを検索" },
      { value: "tool:Grep", label: "Grep", description: "ファイル内容を検索" },
      { value: "tool:WebFetch", label: "WebFetch", description: "Webページを取得" },
      { value: "tool:WebSearch", label: "WebSearch", description: "Web検索を実行" },
      { value: "tool:Task", label: "Task", description: "サブタスクを管理" },
    ],
  },
  {
    label: "Events",
    options: [
      { value: "event:PreToolUse", label: "PreToolUse", description: "ツール実行前に発火" },
      { value: "event:PostToolUse", label: "PostToolUse", description: "ツール実行後に発火" },
      { value: "event:Stop", label: "Stop", description: "エージェント停止時に発火" },
      { value: "event:Notification", label: "Notification", description: "通知発生時に発火" },
      { value: "event:SubagentStop", label: "SubagentStop", description: "サブエージェント停止時に発火" },
    ],
  },
];

/**
 * グループ化された選択値からマッチャーを生成
 */
function parseMatcherValue(selected: string): HookMatcher {
  const [type, name] = selected.split(":");
  if (type === "tool" && name) {
    return { tool: name };
  }
  return name ?? "";
}

/**
 * マッチャーの表示用文字列
 */
function formatMatcherDisplay(matcher: HookMatcher): string {
  if (typeof matcher === "string") {
    return matcher;
  }
  return matcher.tool;
}

/**
 * フックコマンドを文字列に変換
 */
function commandsToString(commands: readonly (string | HookCommand)[] | undefined): string {
  if (!commands || commands.length === 0) {
    return "";
  }
  return commands.map((c) => (typeof c === "string" ? c : c.command)).join("\n");
}

/**
 * 文字列をフックコマンドに変換
 */
function stringToCommands(text: string): string[] {
  return text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function HooksControl({ id, value, onChange, disabled = false }: HooksControlProps) {
  // 編集中のフックのインデックス（-1 = 編集なし）
  const [editingIndex, setEditingIndex] = useState(-1);
  const [editPreCommands, setEditPreCommands] = useState("");
  const [editPostCommands, setEditPostCommands] = useState("");

  // セレクトから選択したら即座にフックを追加して編集モードに
  const handleSelectMatcher = (selected: string) => {
    if (!selected || disabled) {
      return;
    }

    const matcher = parseMatcherValue(selected);
    const newHook: HookConfig = {
      matcher,
      hooks: {},
    };

    const newValue = [...value, newHook];
    onChange(newValue);

    // 新しく追加したフックを編集モードに
    setEditingIndex(newValue.length - 1);
    setEditPreCommands("");
    setEditPostCommands("");
  };

  const handleRemove = (index: number) => {
    if (disabled) {
      return;
    }

    const newValue = [...value];
    newValue.splice(index, 1);
    onChange(newValue);

    // 編集中のものが削除された場合はリセット
    if (editingIndex === index) {
      setEditingIndex(-1);
      return;
    }
    if (editingIndex > index) {
      setEditingIndex(editingIndex - 1);
    }
  };

  const startEditing = (index: number) => {
    const hook = value[index];
    if (hook) {
      setEditingIndex(index);
      setEditPreCommands(commandsToString(hook.hooks.pre));
      setEditPostCommands(commandsToString(hook.hooks.post));
    }
  };

  const saveEditing = () => {
    if (editingIndex < 0) {
      return;
    }

    const hook = value[editingIndex];
    if (!hook) {
      return;
    }

    const preArray = stringToCommands(editPreCommands);
    const postArray = stringToCommands(editPostCommands);

    const updatedHook: HookConfig = {
      matcher: hook.matcher,
      hooks: {
        ...(preArray.length > 0 ? { pre: preArray } : {}),
        ...(postArray.length > 0 ? { post: postArray } : {}),
      },
    };

    const newValue = [...value];
    newValue[editingIndex] = updatedHook;
    onChange(newValue);
    setEditingIndex(-1);
  };

  const cancelEditing = () => {
    // 新しく追加したが何も入力していない場合は削除
    const hook = value[editingIndex];
    if (hook && !hook.hooks.pre?.length && !hook.hooks.post?.length && !editPreCommands && !editPostCommands) {
      handleRemove(editingIndex);
    }
    setEditingIndex(-1);
    setEditPreCommands("");
    setEditPostCommands("");
  };

  return (
    <div className={styles.container}>
      {/* Hook List */}
      {value.length > 0 && (
        <div className={styles.list}>
          {value.map((hook, index) => (
            <div key={index} className={`${styles.item} ${editingIndex === index ? styles.editing : ""}`}>
              <div className={styles.itemHeader}>
                <span className={styles.matcherBadge}>{formatMatcherDisplay(hook.matcher)}</span>
                <div className={styles.itemActions}>
                  {editingIndex !== index && (
                    <button
                      type="button"
                      className={styles.editButton}
                      onClick={() => startEditing(index)}
                      disabled={disabled}
                      aria-label="Edit hook"
                    >
                      <EditIcon />
                    </button>
                  )}
                  <button
                    type="button"
                    className={styles.removeButton}
                    onClick={() => handleRemove(index)}
                    disabled={disabled}
                    aria-label="Remove hook"
                  >
                    <RemoveIcon />
                  </button>
                </div>
              </div>

              {editingIndex === index ? (
                <div className={styles.editForm}>
                  <div className={styles.commandsGrid}>
                    <div className={styles.commandGroup}>
                      <label className={styles.commandLabel}>Pre Commands</label>
                      <CodeEditor
                        value={editPreCommands}
                        onChange={setEditPreCommands}
                        language="bash"
                        placeholder="echo 'before'"
                        disabled={disabled}
                        rows={2}
                      />
                    </div>
                    <div className={styles.commandGroup}>
                      <label className={styles.commandLabel}>Post Commands</label>
                      <CodeEditor
                        value={editPostCommands}
                        onChange={setEditPostCommands}
                        language="bash"
                        placeholder="echo 'after'"
                        disabled={disabled}
                        rows={2}
                      />
                    </div>
                  </div>
                  <div className={styles.editActions}>
                    <button type="button" className={styles.cancelButton} onClick={cancelEditing}>
                      Cancel
                    </button>
                    <button type="button" className={styles.saveButton} onClick={saveEditing} disabled={disabled}>
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <div className={styles.hookDetails}>
                  {hook.hooks.pre && hook.hooks.pre.length > 0 && (
                    <div className={styles.hookGroup}>
                      <span className={styles.hookLabel}>pre:</span>
                      <code className={styles.hookCode}>
                        {hook.hooks.pre.map((c) => (typeof c === "string" ? c : c.command)).join(" && ")}
                      </code>
                    </div>
                  )}
                  {hook.hooks.post && hook.hooks.post.length > 0 && (
                    <div className={styles.hookGroup}>
                      <span className={styles.hookLabel}>post:</span>
                      <code className={styles.hookCode}>
                        {hook.hooks.post.map((c) => (typeof c === "string" ? c : c.command)).join(" && ")}
                      </code>
                    </div>
                  )}
                  {!hook.hooks.pre?.length && !hook.hooks.post?.length && (
                    <span className={styles.emptyCommands}>No commands configured</span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {value.length === 0 && <p className={styles.empty}>No hooks defined</p>}

      {/* Add Hook - 直接セレクトから選択 */}
      <div className={styles.addSection}>
        <GroupedSelect
          id={`${id}-add`}
          value=""
          groups={MATCHER_OPTIONS}
          onChange={handleSelectMatcher}
          placeholder="+ Add hook..."
          disabled={disabled}
          width="full"
        />
      </div>
    </div>
  );
}

function EditIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path
        d="M8.5 2.5L11.5 5.5M1.5 12.5L2.5 9L10 1.5L12.5 4L5 11.5L1.5 12.5Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RemoveIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3.5 3.5L10.5 10.5M3.5 10.5L10.5 3.5" strokeLinecap="round" />
    </svg>
  );
}
