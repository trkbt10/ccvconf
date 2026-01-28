/**
 * 設定コントロールの共通ラッパー
 */

import type { ReactNode } from "react";
import type { ConfigScope } from "@/settings-schema/config-scope.ts";
import { Label, Text, Code, Badge } from "@/components/typography/index.ts";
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
        <Label size="base" weight="medium" htmlFor={settingKey}>
          {label}
        </Label>
        <div className={styles.badges}>
          <Badge size="xs" weight="medium" className={`${styles.sourceBadge} ${styles[source]}`}>
            {source}
          </Badge>
          {isOverridden && (
            <Badge size="xs" weight="medium" variant="muted" className={styles.overriddenBadge}>
              overridden
            </Badge>
          )}
        </div>
      </div>

      <Text size="sm" color="secondary" as="p" className={styles.description}>
        {description}
      </Text>

      <div className={styles.control}>{children}</div>

      {example && (
        <div className={styles.example}>
          <Text size="xs" color="tertiary" as="span">
            Example:
          </Text>
          <Code size="xs">{example}</Code>
        </div>
      )}

      {error && (
        <Text size="sm" color="primary" as="p" className={styles.error}>
          {error}
        </Text>
      )}

      <div className={styles.keyPath}>
        <Code size="xs">{settingKey}</Code>
      </div>
    </div>
  );
}
