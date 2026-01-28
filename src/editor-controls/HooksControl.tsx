/**
 * Hooks 設定コントロール
 */

import { useState } from "react";
import type { HookConfig, HookMatcher } from "@/settings-schema/value-type.ts";
import styles from "./HooksControl.module.css";

type HooksControlProps = {
  id: string;
  value: readonly HookConfig[];
  onChange: (value: HookConfig[]) => void;
  disabled?: boolean;
};

const HOOK_EVENTS = ["PreToolUse", "PostToolUse", "Notification", "Stop"] as const;

export function HooksControl({ id, value, onChange, disabled = false }: HooksControlProps) {
  const [matcherType, setMatcherType] = useState<"event" | "tool">("tool");
  const [matcherValue, setMatcherValue] = useState("");
  const [preCommands, setPreCommands] = useState("");
  const [postCommands, setPostCommands] = useState("");

  const handleAdd = () => {
    if (!matcherValue || disabled) {
      return;
    }

    const matcher: HookMatcher = matcherType === "tool" ? { tool: matcherValue } : matcherValue;

    const preArray = preCommands
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const postArray = postCommands
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const newHook: HookConfig = {
      matcher,
      hooks: {
        ...(preArray.length > 0 ? { pre: preArray } : {}),
        ...(postArray.length > 0 ? { post: postArray } : {}),
      },
    };

    onChange([...value, newHook]);
    setMatcherValue("");
    setPreCommands("");
    setPostCommands("");
  };

  const handleRemove = (index: number) => {
    if (!disabled) {
      const newValue = [...value];
      newValue.splice(index, 1);
      onChange(newValue);
    }
  };

  const formatMatcher = (matcher: HookMatcher): string => {
    if (typeof matcher === "string") {
      return matcher;
    }
    return `tool: ${matcher.tool}`;
  };

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        <div className={styles.matcherRow}>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Matcher Type</label>
            <select
              id={id}
              className={styles.select}
              value={matcherType}
              onChange={(e) => setMatcherType(e.target.value as "event" | "tool")}
              disabled={disabled}
            >
              <option value="tool">Tool</option>
              <option value="event">Event</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>{matcherType === "tool" ? "Tool Name" : "Event"}</label>
            {matcherType === "event" ? (
              <select
                className={styles.select}
                value={matcherValue}
                onChange={(e) => setMatcherValue(e.target.value)}
                disabled={disabled}
              >
                <option value="">Select event...</option>
                {HOOK_EVENTS.map((event) => (
                  <option key={event} value={event}>
                    {event}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                className={styles.input}
                value={matcherValue}
                onChange={(e) => setMatcherValue(e.target.value)}
                placeholder="e.g., Bash, Write"
                disabled={disabled}
              />
            )}
          </div>
        </div>

        <div className={styles.hooksRow}>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Pre Commands (one per line)</label>
            <textarea
              className={styles.textarea}
              value={preCommands}
              onChange={(e) => setPreCommands(e.target.value)}
              placeholder="echo 'before'"
              disabled={disabled}
              rows={2}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Post Commands (one per line)</label>
            <textarea
              className={styles.textarea}
              value={postCommands}
              onChange={(e) => setPostCommands(e.target.value)}
              placeholder="echo 'after'"
              disabled={disabled}
              rows={2}
            />
          </div>
        </div>

        <button type="button" className={styles.addButton} onClick={handleAdd} disabled={disabled || !matcherValue}>
          Add Hook
        </button>
      </div>

      {value.length > 0 && (
        <ul className={styles.list}>
          {value.map((hook, index) => (
            <li key={index} className={styles.item}>
              <div className={styles.hookContent}>
                <span className={styles.matcherBadge}>{formatMatcher(hook.matcher)}</span>
                <div className={styles.hookDetails}>
                  {hook.hooks.pre && hook.hooks.pre.length > 0 && (
                    <div className={styles.hookGroup}>
                      <span className={styles.hookLabel}>pre:</span>
                      <code>{hook.hooks.pre.map((c) => (typeof c === "string" ? c : c.command)).join(", ")}</code>
                    </div>
                  )}
                  {hook.hooks.post && hook.hooks.post.length > 0 && (
                    <div className={styles.hookGroup}>
                      <span className={styles.hookLabel}>post:</span>
                      <code>{hook.hooks.post.map((c) => (typeof c === "string" ? c : c.command)).join(", ")}</code>
                    </div>
                  )}
                </div>
              </div>
              <button
                type="button"
                className={styles.removeButton}
                onClick={() => handleRemove(index)}
                disabled={disabled}
                aria-label="Remove hook"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.5 3.5L10.5 10.5M3.5 10.5L10.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}

      {value.length === 0 && <p className={styles.empty}>No hooks defined</p>}
    </div>
  );
}
