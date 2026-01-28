/**
 * 汎用リストエディタコンポーネント
 *
 * - 常にインライン入力フォームを表示（レイアウトシフトなし）
 * - アイテムはホバーで削除ボタン表示
 */

import { useState, type ReactNode } from "react";
import styles from "./ListEditor.module.css";

export type ListItem<T> = {
  id: string;
  data: T;
};

type ListEditorProps<T> = {
  items: ListItem<T>[];
  renderItem: (item: T) => ReactNode;
  renderInlineForm: (onAdd: (item: T) => void) => ReactNode;
  onAdd: (item: T) => void;
  onAddEmpty: () => void;
  onRemove: (id: string) => void;
  disabled?: boolean;
};

export function ListEditor<T>({
  items,
  renderItem,
  renderInlineForm,
  onAdd,
  onAddEmpty,
  onRemove,
  disabled = false,
}: ListEditorProps<T>) {
  return (
    <div className={styles.container}>
      {items.map((item) => (
        <div key={item.id} className={styles.item}>
          <div className={styles.itemContent}>{renderItem(item.data)}</div>
          {!disabled && (
            <button type="button" className={styles.deleteButton} onClick={() => onRemove(item.id)} aria-label="Delete">
              ×
            </button>
          )}
        </div>
      ))}
      {!disabled && (
        <div className={styles.addRow}>
          <div className={styles.inlineForm}>{renderInlineForm(onAdd)}</div>
          <button type="button" className={styles.addButton} onClick={onAddEmpty} aria-label="Add">
            +
          </button>
        </div>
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
  placeholder = "Add item...",
  disabled = false,
}: StringListEditorProps) {
  const [inputValue, setInputValue] = useState("");

  const listItems: ListItem<string>[] = items.map((item, index) => ({
    id: String(index),
    data: item,
  }));

  const handleAdd = () => {
    if (inputValue.trim()) {
      onChange([...items, inputValue.trim()]);
      setInputValue("");
    }
  };

  const handleAddEmpty = () => {
    onChange([...items, ""]);
  };

  const handleRemove = (id: string) => {
    const index = parseInt(id, 10);
    const newItems = [...items];
    newItems.splice(index, 1);
    onChange(newItems);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <ListEditor
      items={listItems}
      renderItem={(item) => <span className={styles.stringValue}>{item}</span>}
      renderInlineForm={() => (
        <input
          type="text"
          className={styles.input}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleAdd}
          placeholder={placeholder}
        />
      )}
      onAdd={handleAdd}
      onAddEmpty={handleAddEmpty}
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
  const [keyInput, setKeyInput] = useState("");
  const [valueInput, setValueInput] = useState("");

  const listItems: ListItem<KeyValueEntry>[] = Object.entries(entries).map(([key, value]) => ({
    id: key,
    data: { key, value },
  }));

  const handleAdd = () => {
    if (keyInput.trim()) {
      onChange({ ...entries, [keyInput.trim()]: valueInput });
      setKeyInput("");
      setValueInput("");
    }
  };

  const handleAddEmpty = () => {
    // Generate a unique temporary key for empty entry
    const tempKey = `_new_${Date.now()}`;
    onChange({ ...entries, [tempKey]: "" });
  };

  const handleRemove = (id: string) => {
    const newEntries = { ...entries };
    delete newEntries[id];
    onChange(newEntries);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <ListEditor
      items={listItems}
      renderItem={(entry) => (
        <div className={styles.kvRow}>
          <span className={styles.kvKey}>{entry.key}</span>
          <span className={styles.kvSep}>=</span>
          <span className={styles.kvValue}>{entry.value}</span>
        </div>
      )}
      renderInlineForm={() => (
        <div className={styles.kvInputRow}>
          <input
            type="text"
            className={styles.kvKeyInput}
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={keyPlaceholder}
          />
          <span className={styles.kvSep}>=</span>
          <input
            type="text"
            className={styles.kvValueInput}
            value={valueInput}
            onChange={(e) => setValueInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleAdd}
            placeholder={valuePlaceholder}
          />
        </div>
      )}
      onAdd={handleAdd}
      onAddEmpty={handleAddEmpty}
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
  const [tool, setTool] = useState("Bash");
  const [prompt, setPrompt] = useState("");

  const listItems: ListItem<PermissionRule>[] = rules.map((rule, index) => ({
    id: String(index),
    data: rule,
  }));

  const handleAdd = () => {
    onChange([...rules, { tool, ...(prompt.trim() ? { prompt: prompt.trim() } : {}) }]);
    setTool("Bash");
    setPrompt("");
  };

  const handleAddEmpty = () => {
    onChange([...rules, { tool: "Bash" }]);
  };

  const handleRemove = (id: string) => {
    const index = parseInt(id, 10);
    const newRules = [...rules];
    newRules.splice(index, 1);
    onChange(newRules);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <ListEditor
      items={listItems}
      renderItem={(rule) => (
        <div className={styles.ruleRow}>
          <span className={styles.ruleTool}>{rule.tool}</span>
          {rule.prompt && <span className={styles.rulePrompt}>({rule.prompt})</span>}
        </div>
      )}
      renderInlineForm={() => (
        <div className={styles.ruleInputRow}>
          <select className={styles.select} value={tool} onChange={(e) => setTool(e.target.value)}>
            {COMMON_TOOLS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <input
            type="text"
            className={styles.input}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleAdd}
            placeholder="pattern (optional)"
          />
        </div>
      )}
      onAdd={handleAdd}
      onAddEmpty={handleAddEmpty}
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
  const [matcherType, setMatcherType] = useState<"tool" | "event">("tool");
  const [matcherValue, setMatcherValue] = useState("Bash");
  const [preCommand, setPreCommand] = useState("");
  const [postCommand, setPostCommand] = useState("");

  const listItems: ListItem<HookConfig>[] = hooks.map((hook, index) => ({
    id: String(index),
    data: hook,
  }));

  const formatMatcher = (matcher: HookMatcher): string => {
    if (typeof matcher === "string") {
      return matcher;
    }
    return `Tool: ${matcher.tool}`;
  };

  const formatCommands = (hook: HookConfig): string => {
    const parts: string[] = [];
    if (hook.hooks.pre?.length) {
      parts.push(`${hook.hooks.pre.length} pre`);
    }
    if (hook.hooks.post?.length) {
      parts.push(`${hook.hooks.post.length} post`);
    }
    return parts.length > 0 ? parts.join(", ") : "—";
  };

  const handleAdd = () => {
    if (!preCommand.trim() && !postCommand.trim()) {
      return;
    }
    const matcher: HookMatcher = matcherType === "tool" ? { tool: matcherValue } : matcherValue;
    const hook: HookConfig = {
      matcher,
      hooks: {},
    };
    if (preCommand.trim()) {
      hook.hooks.pre = [preCommand.trim()];
    }
    if (postCommand.trim()) {
      hook.hooks.post = [postCommand.trim()];
    }
    onChange([...hooks, hook]);
    setPreCommand("");
    setPostCommand("");
  };

  const handleAddEmpty = () => {
    const matcher: HookMatcher = matcherType === "tool" ? { tool: matcherValue } : matcherValue;
    onChange([...hooks, { matcher, hooks: {} }]);
  };

  const handleRemove = (id: string) => {
    const index = parseInt(id, 10);
    const newHooks = [...hooks];
    newHooks.splice(index, 1);
    onChange(newHooks);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <ListEditor
      items={listItems}
      renderItem={(hook) => (
        <div className={styles.hookRow}>
          <span className={styles.hookMatcher}>{formatMatcher(hook.matcher)}</span>
          <span className={styles.hookCommands}>{formatCommands(hook)}</span>
        </div>
      )}
      renderInlineForm={() => (
        <div className={styles.hookInputForm} onKeyDown={handleKeyDown}>
          <div className={styles.hookInputRow}>
            <select
              className={styles.select}
              value={matcherType}
              onChange={(e) => {
                const type = e.target.value as "tool" | "event";
                setMatcherType(type);
                setMatcherValue(type === "tool" ? "Bash" : "PreToolUse");
              }}
            >
              <option value="tool">Tool</option>
              <option value="event">Event</option>
            </select>
            <select className={styles.select} value={matcherValue} onChange={(e) => setMatcherValue(e.target.value)}>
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
              onChange={(e) => setPreCommand(e.target.value)}
              placeholder="pre command"
            />
            <input
              type="text"
              className={styles.input}
              value={postCommand}
              onChange={(e) => setPostCommand(e.target.value)}
              onBlur={handleAdd}
              placeholder="post command"
            />
          </div>
        </div>
      )}
      onAdd={handleAdd}
      onAddEmpty={handleAddEmpty}
      onRemove={handleRemove}
      disabled={disabled}
    />
  );
}
