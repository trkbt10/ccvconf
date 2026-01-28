/**
 * 汎用リストエディタコンポーネント
 *
 * - 全アイテムが編集可能（表示と入力の形状が一致）
 * - アイテムはホバーで削除ボタン表示
 * - 末尾に追加ボタン
 */

import type { ReactNode } from "react";
import styles from "./ListEditor.module.css";
import { TableEditor, type TableColumn } from "./TableEditor";
import { RichSelect } from "./RichSelect";
import { GroupedSelect } from "./GroupedSelect";
import { TOOL_OPTIONS, MATCHER_GROUPED_OPTIONS } from "./rich-select-options";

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
  const columns: TableColumn<string>[] = [
    {
      header: "Value",
      width: "1fr",
      render: (item, onItemChange, isDisabled) => (
        <input
          type="text"
          className={styles.tableInput}
          value={item}
          onChange={(e) => onItemChange(e.target.value)}
          placeholder={placeholder}
          disabled={isDisabled}
        />
      ),
    },
  ];

  return (
    <TableEditor
      items={items}
      columns={columns}
      onUpdate={(index, newValue) => {
        const newItems = [...items];
        newItems[index] = newValue;
        onChange(newItems);
      }}
      onRemove={(index) => {
        const newItems = [...items];
        newItems.splice(index, 1);
        onChange(newItems);
      }}
      onAdd={() => onChange([...items, ""])}
      addLabel="+ Add"
      emptyMessage="No items. Click to add one."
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
  // Convert to array
  const items: KeyValueEntry[] = Object.entries(entries).map(([key, value]) => ({ key, value }));

  const columns: TableColumn<KeyValueEntry>[] = [
    {
      header: "Name",
      width: "200px",
      render: (entry, onItemChange, isDisabled) => (
        <input
          type="text"
          className={styles.tableInput}
          value={entry.key}
          onChange={(e) => onItemChange({ ...entry, key: e.target.value })}
          placeholder={keyPlaceholder}
          disabled={isDisabled}
        />
      ),
    },
    {
      header: "Value",
      width: "1fr",
      render: (entry, onItemChange, isDisabled) => (
        <input
          type="text"
          className={styles.tableInput}
          value={entry.value}
          onChange={(e) => onItemChange({ ...entry, value: e.target.value })}
          placeholder={valuePlaceholder}
          disabled={isDisabled}
        />
      ),
    },
  ];

  const handleUpdate = (index: number, newEntry: KeyValueEntry) => {
    const entriesArray = Object.entries(entries);
    const newEntries: Record<string, string> = {};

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

  const handleRemove = (index: number) => {
    const entriesArray = Object.entries(entries);
    const keyToRemove = entriesArray[index]?.[0];
    if (keyToRemove !== undefined) {
      const newEntries = { ...entries };
      delete newEntries[keyToRemove];
      onChange(newEntries);
    }
  };

  const handleAdd = () => {
    let counter = 0;
    let newKey = "";
    while (newKey === "" || newKey in entries) {
      newKey = counter === 0 ? "" : `key_${counter}`;
      counter++;
    }
    onChange({ ...entries, [newKey]: "" });
  };

  return (
    <TableEditor
      items={items}
      columns={columns}
      onUpdate={handleUpdate}
      onRemove={handleRemove}
      onAdd={handleAdd}
      addLabel="+ Add Variable"
      emptyMessage="No environment variables defined."
      disabled={disabled}
      getKey={(entry) => entry.key || "new"}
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
  const items: KeyBooleanEntry[] = Object.entries(entries).map(([key, value]) => ({ key, value }));

  const columns: TableColumn<KeyBooleanEntry>[] = [
    {
      header: "Name",
      width: "1fr",
      render: (entry, onItemChange, isDisabled) => (
        <input
          type="text"
          className={styles.tableInput}
          value={entry.key}
          onChange={(e) => onItemChange({ ...entry, key: e.target.value })}
          placeholder={keyPlaceholder}
          disabled={isDisabled}
        />
      ),
    },
    {
      header: "Enabled",
      width: "80px",
      render: (entry, onItemChange, isDisabled) => (
        <label className={styles.toggleLabel}>
          <input
            type="checkbox"
            className={styles.toggleInput}
            checked={entry.value}
            onChange={(e) => onItemChange({ ...entry, value: e.target.checked })}
            disabled={isDisabled}
          />
          <span className={styles.toggleSwitch} />
        </label>
      ),
    },
  ];

  const handleUpdate = (index: number, newEntry: KeyBooleanEntry) => {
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

  const handleRemove = (index: number) => {
    const entriesArray = Object.entries(entries);
    const keyToRemove = entriesArray[index]?.[0];
    if (keyToRemove !== undefined) {
      const newEntries = { ...entries };
      delete newEntries[keyToRemove];
      onChange(newEntries);
    }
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

  return (
    <TableEditor
      items={items}
      columns={columns}
      onUpdate={handleUpdate}
      onRemove={handleRemove}
      onAdd={handleAdd}
      addLabel="+ Add"
      emptyMessage="No items defined."
      disabled={disabled}
      getKey={(entry) => entry.key || "new"}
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

export function PermissionRuleListEditor({ rules, onChange, disabled = false }: PermissionRuleListEditorProps) {
  const columns: TableColumn<PermissionRule>[] = [
    {
      header: "Tool",
      width: "140px",
      render: (rule, onItemChange, isDisabled) => (
        <RichSelect
          id={`permission-tool-${rule.tool}`}
          value={rule.tool}
          options={TOOL_OPTIONS}
          onChange={(value) => onItemChange({ ...rule, tool: value })}
          disabled={isDisabled}
          width="full"
        />
      ),
    },
    {
      header: "Pattern",
      width: "1fr",
      render: (rule, onItemChange, isDisabled) => (
        <input
          type="text"
          className={styles.tableInput}
          value={rule.prompt ?? ""}
          onChange={(e) => onItemChange({ ...rule, prompt: e.target.value || undefined })}
          placeholder="pattern (optional)"
          disabled={isDisabled}
        />
      ),
    },
  ];

  return (
    <TableEditor
      items={rules}
      columns={columns}
      onUpdate={(index, newRule) => {
        const newRules = [...rules];
        newRules[index] = newRule;
        onChange(newRules);
      }}
      onRemove={(index) => {
        const newRules = [...rules];
        newRules.splice(index, 1);
        onChange(newRules);
      }}
      onAdd={() => onChange([...rules, { tool: "Bash" }])}
      addLabel="+ Add Rule"
      emptyMessage="No rules defined."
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

/**
 * マッチャーを "tool:Bash" や "event:PreToolUse" 形式の文字列に変換
 */
function matcherToSelectValue(matcher: HookMatcher): string {
  if (typeof matcher === "string") {
    return `event:${matcher}`;
  }
  return `tool:${matcher.tool}`;
}

/**
 * "tool:Bash" や "event:PreToolUse" 形式の文字列をマッチャーに変換
 */
function selectValueToMatcher(value: string): HookMatcher {
  const [type, name] = value.split(":");
  if (type === "tool" && name) {
    return { tool: name };
  }
  return name ?? "";
}

function getPreCommand(hook: HookConfig): string {
  const pre = hook.hooks.pre?.[0];
  if (!pre) {
    return "";
  }
  return typeof pre === "string" ? pre : pre.command;
}

function getPostCommand(hook: HookConfig): string {
  const post = hook.hooks.post?.[0];
  if (!post) {
    return "";
  }
  return typeof post === "string" ? post : post.command;
}

export function HooksListEditor({ hooks, onChange, disabled = false }: HooksListEditorProps) {
  const columns: TableColumn<HookConfig>[] = [
    {
      header: "Matcher",
      width: "180px",
      render: (hook, onItemChange, isDisabled) => (
        <GroupedSelect
          id={`hook-matcher-${matcherToSelectValue(hook.matcher)}`}
          value={matcherToSelectValue(hook.matcher)}
          groups={MATCHER_GROUPED_OPTIONS}
          onChange={(value) => onItemChange({ ...hook, matcher: selectValueToMatcher(value) })}
          disabled={isDisabled}
          width="full"
        />
      ),
    },
    {
      header: "Pre Command",
      width: "1fr",
      render: (hook, onItemChange, isDisabled) => {
        const preCommand = getPreCommand(hook);
        const postCommand = getPostCommand(hook);
        return (
          <input
            type="text"
            className={styles.tableInput}
            value={preCommand}
            onChange={(e) => {
              const newHooks: HookConfig["hooks"] = {};
              if (e.target.value.trim()) {
                newHooks.pre = [e.target.value.trim()];
              }
              if (postCommand.trim()) {
                newHooks.post = [postCommand.trim()];
              }
              onItemChange({ ...hook, hooks: newHooks });
            }}
            placeholder="echo 'before'"
            disabled={isDisabled}
          />
        );
      },
    },
    {
      header: "Post Command",
      width: "1fr",
      render: (hook, onItemChange, isDisabled) => {
        const preCommand = getPreCommand(hook);
        const postCommand = getPostCommand(hook);
        return (
          <input
            type="text"
            className={styles.tableInput}
            value={postCommand}
            onChange={(e) => {
              const newHooks: HookConfig["hooks"] = {};
              if (preCommand.trim()) {
                newHooks.pre = [preCommand.trim()];
              }
              if (e.target.value.trim()) {
                newHooks.post = [e.target.value.trim()];
              }
              onItemChange({ ...hook, hooks: newHooks });
            }}
            placeholder="echo 'after'"
            disabled={isDisabled}
          />
        );
      },
    },
  ];

  return (
    <TableEditor
      items={hooks}
      columns={columns}
      onUpdate={(index, newHook) => {
        const newHooks = [...hooks];
        newHooks[index] = newHook;
        onChange(newHooks);
      }}
      onRemove={(index) => {
        const newHooks = [...hooks];
        newHooks.splice(index, 1);
        onChange(newHooks);
      }}
      onAdd={() => onChange([...hooks, { matcher: { tool: "Bash" }, hooks: {} }])}
      addLabel="+ Add Hook"
      emptyMessage="No hooks defined."
      disabled={disabled}
    />
  );
}
