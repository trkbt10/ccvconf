/**
 * 設定コントロールの共通ラッパー
 */

import type { ReactNode } from "react";
import type { ConfigScope } from "@/settings-schema/config-scope.ts";
import styles from "./ControlWrapper.module.css";

type ControlWrapperProps = {
  label: string;
  description: string;
  settingKey: string;
  source: ConfigScope | "default";
  isOverridden: boolean;
  example?: string;
  error?: string;
  children: ReactNode;
};

export function ControlWrapper({
  label,
  description,
  settingKey,
  source,
  isOverridden,
  example,
  error,
  children,
}: ControlWrapperProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <label className={styles.label} htmlFor={settingKey}>
          {label}
        </label>
        <div className={styles.badges}>
          <span className={`${styles.sourceBadge} ${styles[source]}`}>{source}</span>
          {isOverridden && (
            <span className={styles.overriddenBadge} title="Overridden by higher priority scope">
              overridden
            </span>
          )}
        </div>
      </div>

      <p className={styles.description}>{description}</p>

      <div className={styles.control}>{children}</div>

      {example && (
        <div className={styles.example}>
          <span className={styles.exampleLabel}>Example:</span>
          <code className={styles.exampleCode}>{example}</code>
        </div>
      )}

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.keyPath}>
        <code>{settingKey}</code>
      </div>
    </div>
  );
}
