/**
 * 汎用リストエディタコンポーネント
 *
 * - 全アイテムが編集可能（表示と入力の形状が一致）
 * - アイテムはホバーで削除ボタン表示
 * - 末尾に追加ボタン
 */

import type { ReactNode } from "react";
import styles from "./ListEditor.module.css";

export type ListItem<T> = {
  id: string;
  data: T;
};

type ListEditorProps<T> = {
  items: ListItem<T>[];
  renderEditableItem: (item: T, id: string, onChange: (newData: T) => void) => ReactNode;
  onUpdate: (id: string, newData: T) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  disabled?: boolean;
};

export function ListEditor<T>({
  items,
  renderEditableItem,
  onUpdate,
  onAdd,
  onRemove,
  disabled = false,
}: ListEditorProps<T>) {
  return (
    <div className={styles.container}>
      {items.map((item) => (
        <div key={item.id} className={styles.item}>
          <div className={styles.itemContent}>
            {renderEditableItem(item.data, item.id, (newData) => onUpdate(item.id, newData))}
          </div>
          {!disabled && (
            <button type="button" className={styles.deleteButton} onClick={() => onRemove(item.id)} aria-label="Delete">
              ×
            </button>
          )}
        </div>
      ))}
      {!disabled && (
        <button type="button" className={styles.addButton} onClick={onAdd} aria-label="Add">
          Add item
        </button>
      )}
    </div>
  );
}

/**
 * シンプルな文字列リスト用
 */
type StringListEditorProps = {
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
};

export function StringListEditor({
  items,
  onChange,
  placeholder = "Enter value...",
  disabled = false,
}: StringListEditorProps) {
  const listItems: ListItem<string>[] = items.map((item, index) => ({
    id: String(index),
    data: item,
  }));

  const handleUpdate = (id: string, newValue: string) => {
    const index = parseInt(id, 10);
    const newItems = [...items];
    newItems[index] = newValue;
    onChange(newItems);
  };

  const handleAdd = () => {
    onChange([...items, ""]);
  };

  const handleRemove = (id: string) => {
    const index = parseInt(id, 10);
    const newItems = [...items];
    newItems.splice(index, 1);
    onChange(newItems);
  };

  return (
    <ListEditor
      items={listItems}
      renderEditableItem={(item, _id, onItemChange) => (
        <input
          type="text"
          className={styles.input}
          value={item}
          onChange={(e) => onItemChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
        />
      )}
      onUpdate={handleUpdate}
      onAdd={handleAdd}
      onRemove={handleRemove}
      disabled={disabled}
    />
  );
}

/**
 * キーバリュー（環境変数など）用
 */
type KeyValueEntry = { key: string; value: string };

type KeyValueListEditorProps = {
  entries: Record<string, string>;
  onChange: (entries: Record<string, string>) => void;
  keyPlaceholder?: string;
  valuePlaceholder?: string;
  disabled?: boolean;
};

export function KeyValueListEditor({
  entries,
  onChange,
  keyPlaceholder = "Key",
  valuePlaceholder = "Value",
  disabled = false,
}: KeyValueListEditorProps) {
  // Convert to array with stable IDs
  const listItems: ListItem<KeyValueEntry>[] = Object.entries(entries).map(([key, value], index) => ({
    id: String(index),
    data: { key, value },
  }));

  const handleUpdate = (id: string, newEntry: KeyValueEntry) => {
    const index = parseInt(id, 10);
    const entriesArray = Object.entries(entries);

    const newEntries: Record<string, string> = {};
    entriesArray.forEach(([k, v], i) => {
      if (i === index) {
        newEntries[newEntry.key] = newEntry.value;
        return;
      }
      // Avoid key collision - skip if this key matches the new key
      if (k === newEntry.key) {
        return;
      }
      newEntries[k] = v;
    });
    onChange(newEntries);
  };

  const handleAdd = () => {
    // Find a unique key
    let counter = 0;
    let newKey = "";
    while (newKey === "" || newKey in entries) {
      newKey = counter === 0 ? "" : `key_${counter}`;
      counter++;
    }
    onChange({ ...entries, [newKey]: "" });
  };

  const handleRemove = (id: string) => {
    const index = parseInt(id, 10);
    const entriesArray = Object.entries(entries);
    const keyToRemove = entriesArray[index]?.[0];
    if (keyToRemove !== undefined) {
      const newEntries = { ...entries };
      delete newEntries[keyToRemove];
      onChange(newEntries);
    }
  };

  return (
    <ListEditor
      items={listItems}
      renderEditableItem={(entry, _id, onItemChange) => (
        <div className={styles.kvInputRow}>
          <input
            type="text"
            className={styles.kvKeyInput}
            value={entry.key}
            onChange={(e) => onItemChange({ ...entry, key: e.target.value })}
            placeholder={keyPlaceholder}
            disabled={disabled}
          />
          <span className={styles.kvSep}>=</span>
          <input
            type="text"
            className={styles.kvValueInput}
            value={entry.value}
            onChange={(e) => onItemChange({ ...entry, value: e.target.value })}
            placeholder={valuePlaceholder}
            disabled={disabled}
          />
        </div>
      )}
      onUpdate={handleUpdate}
      onAdd={handleAdd}
      onRemove={handleRemove}
      disabled={disabled}
    />
  );
}

/**
 * キー+ブーリアン（プラグイン有効/無効など）用
 */
type KeyBooleanEntry = { key: string; value: boolean };

type KeyBooleanListEditorProps = {
  entries: Record<string, boolean>;
  onChange: (entries: Record<string, boolean>) => void;
  keyPlaceholder?: string;
  disabled?: boolean;
};

export function KeyBooleanListEditor({
  entries,
  onChange,
  keyPlaceholder = "Key",
  disabled = false,
}: KeyBooleanListEditorProps) {
  const listItems: ListItem<KeyBooleanEntry>[] = Object.entries(entries).map(([key, value], index) => ({
    id: String(index),
    data: { key, value },
  }));

  const handleUpdate = (id: string, newEntry: KeyBooleanEntry) => {
    const index = parseInt(id, 10);
    const entriesArray = Object.entries(entries);

    const newEntries: Record<string, boolean> = {};
    entriesArray.forEach(([k, v], i) => {
      if (i === index) {
        newEntries[newEntry.key] = newEntry.value;
        return;
      }
      if (k === newEntry.key) {
        return;
      }
      newEntries[k] = v;
    });
    onChange(newEntries);
  };

  const handleAdd = () => {
    let counter = 0;
    let newKey = "";
    while (newKey === "" || newKey in entries) {
      newKey = counter === 0 ? "" : `key_${counter}`;
      counter++;
    }
    onChange({ ...entries, [newKey]: true });
  };

  const handleRemove = (id: string) => {
    const index = parseInt(id, 10);
    const entriesArray = Object.entries(entries);
    const keyToRemove = entriesArray[index]?.[0];
    if (keyToRemove !== undefined) {
      const newEntries = { ...entries };
      delete newEntries[keyToRemove];
      onChange(newEntries);
    }
  };

  return (
    <ListEditor
      items={listItems}
      renderEditableItem={(entry, _id, onItemChange) => (
        <div className={styles.kvBooleanRow}>
          <input
            type="text"
            className={styles.kvKeyInput}
            value={entry.key}
            onChange={(e) => onItemChange({ ...entry, key: e.target.value })}
            placeholder={keyPlaceholder}
            disabled={disabled}
          />
          <label className={styles.toggleLabel}>
            <input
              type="checkbox"
              className={styles.toggleInput}
              checked={entry.value}
              onChange={(e) => onItemChange({ ...entry, value: e.target.checked })}
              disabled={disabled}
            />
            <span className={styles.toggleSwitch} />
            <span className={styles.toggleText}>{entry.value ? "有効" : "無効"}</span>
          </label>
        </div>
      )}
      onUpdate={handleUpdate}
      onAdd={handleAdd}
      onRemove={handleRemove}
      disabled={disabled}
    />
  );
}

/**
 * 権限ルール用
 */
type PermissionRule = {
  tool: string;
  prompt?: string;
};

type PermissionRuleListEditorProps = {
  rules: PermissionRule[];
  onChange: (rules: PermissionRule[]) => void;
  disabled?: boolean;
};

const COMMON_TOOLS = ["Bash", "Read", "Write", "Edit", "Glob", "Grep", "WebFetch", "WebSearch", "Task"] as const;

export function PermissionRuleListEditor({ rules, onChange, disabled = false }: PermissionRuleListEditorProps) {
  const listItems: ListItem<PermissionRule>[] = rules.map((rule, index) => ({
    id: String(index),
    data: rule,
  }));

  const handleUpdate = (id: string, newRule: PermissionRule) => {
    const index = parseInt(id, 10);
    const newRules = [...rules];
    newRules[index] = newRule;
    onChange(newRules);
  };

  const handleAdd = () => {
    onChange([...rules, { tool: "Bash" }]);
  };

  const handleRemove = (id: string) => {
    const index = parseInt(id, 10);
    const newRules = [...rules];
    newRules.splice(index, 1);
    onChange(newRules);
  };

  return (
    <ListEditor
      items={listItems}
      renderEditableItem={(rule, _id, onItemChange) => (
        <div className={styles.ruleInputRow}>
          <select
            className={styles.select}
            value={rule.tool}
            onChange={(e) => onItemChange({ ...rule, tool: e.target.value })}
            disabled={disabled}
          >
            {COMMON_TOOLS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <input
            type="text"
            className={styles.input}
            value={rule.prompt ?? ""}
            onChange={(e) => onItemChange({ ...rule, prompt: e.target.value || undefined })}
            placeholder="pattern (optional)"
            disabled={disabled}
          />
        </div>
      )}
      onUpdate={handleUpdate}
      onAdd={handleAdd}
      onRemove={handleRemove}
      disabled={disabled}
    />
  );
}

/**
 * Hooks 設定用
 */
export type HookMatcher = string | { tool: string };
export type HookCommand = string | { command: string; timeout?: number };
export type HookConfig = {
  matcher: HookMatcher;
  hooks: {
    pre?: HookCommand[];
    post?: HookCommand[];
  };
};

type HooksListEditorProps = {
  hooks: HookConfig[];
  onChange: (hooks: HookConfig[]) => void;
  disabled?: boolean;
};

const HOOK_EVENTS = ["PreToolUse", "PostToolUse", "Stop", "Notification", "SubagentStop"] as const;

export function HooksListEditor({ hooks, onChange, disabled = false }: HooksListEditorProps) {
  const listItems: ListItem<HookConfig>[] = hooks.map((hook, index) => ({
    id: String(index),
    data: hook,
  }));

  const getMatcherType = (matcher: HookMatcher): "tool" | "event" => {
    if (typeof matcher === "string") {
      return "event";
    }
    return "tool";
  };

  const getMatcherValue = (matcher: HookMatcher): string => {
    if (typeof matcher === "string") {
      return matcher;
    }
    return matcher.tool;
  };

  const getPreCommand = (hook: HookConfig): string => {
    const pre = hook.hooks.pre?.[0];
    if (!pre) {
      return "";
    }
    return typeof pre === "string" ? pre : pre.command;
  };

  const getPostCommand = (hook: HookConfig): string => {
    const post = hook.hooks.post?.[0];
    if (!post) {
      return "";
    }
    return typeof post === "string" ? post : post.command;
  };

  const handleUpdate = (id: string, newHook: HookConfig) => {
    const index = parseInt(id, 10);
    const newHooks = [...hooks];
    newHooks[index] = newHook;
    onChange(newHooks);
  };

  const handleAdd = () => {
    onChange([...hooks, { matcher: { tool: "Bash" }, hooks: {} }]);
  };

  const handleRemove = (id: string) => {
    const index = parseInt(id, 10);
    const newHooks = [...hooks];
    newHooks.splice(index, 1);
    onChange(newHooks);
  };

  return (
    <ListEditor
      items={listItems}
      renderEditableItem={(hook, _id, onItemChange) => {
        const matcherType = getMatcherType(hook.matcher);
        const matcherValue = getMatcherValue(hook.matcher);
        const preCommand = getPreCommand(hook);
        const postCommand = getPostCommand(hook);

        const updateMatcher = (type: "tool" | "event", value: string) => {
          const newMatcher: HookMatcher = type === "tool" ? { tool: value } : value;
          onItemChange({ ...hook, matcher: newMatcher });
        };

        const updateCommands = (pre: string, post: string) => {
          const newHooks: HookConfig["hooks"] = {};
          if (pre.trim()) {
            newHooks.pre = [pre.trim()];
          }
          if (post.trim()) {
            newHooks.post = [post.trim()];
          }
          onItemChange({ ...hook, hooks: newHooks });
        };

        return (
          <div className={styles.hookInputForm}>
            <div className={styles.hookInputRow}>
              <select
                className={styles.select}
                value={matcherType}
                onChange={(e) => {
                  const type = e.target.value as "tool" | "event";
                  const defaultValue = type === "tool" ? "Bash" : "PreToolUse";
                  updateMatcher(type, defaultValue);
                }}
                disabled={disabled}
              >
                <option value="tool">Tool</option>
                <option value="event">Event</option>
              </select>
              <select
                className={styles.select}
                value={matcherValue}
                onChange={(e) => updateMatcher(matcherType, e.target.value)}
                disabled={disabled}
              >
                {(matcherType === "tool" ? COMMON_TOOLS : HOOK_EVENTS).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className={styles.hookInputRow}>
              <input
                type="text"
                className={styles.input}
                value={preCommand}
                onChange={(e) => updateCommands(e.target.value, postCommand)}
                placeholder="pre command"
                disabled={disabled}
              />
              <input
                type="text"
                className={styles.input}
                value={postCommand}
                onChange={(e) => updateCommands(preCommand, e.target.value)}
                placeholder="post command"
                disabled={disabled}
              />
            </div>
          </div>
        );
      }}
      onUpdate={handleUpdate}
      onAdd={handleAdd}
      onRemove={handleRemove}
      disabled={disabled}
    />
  );
}
