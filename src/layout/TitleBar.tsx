/**
 * macOS 風タイトルバー（信号機ボタン付き）
 */

import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Heading } from "@/components/typography/index.ts";
import styles from "./TitleBar.module.css";

type TitleBarProps = {
  title: string;
  onBack?: () => void;
  onForward?: () => void;
  canGoBack?: boolean;
  canGoForward?: boolean;
  actions?: ReactNode;
};

export function TitleBar({
  title,
  onBack,
  onForward,
  canGoBack = false,
  canGoForward = false,
  actions,
}: TitleBarProps) {
  return (
    <div className={styles.titleBar}>
      <div className={styles.left}>
        <div className={styles.trafficLights}>
          <span className={`${styles.light} ${styles.red}`} />
          <span className={`${styles.light} ${styles.yellow}`} />
          <span className={`${styles.light} ${styles.green}`} />
        </div>
        <div className={styles.nav}>
          <button
            className={`${styles.navButton} ${!canGoBack ? styles.disabled : ""}`}
            onClick={onBack}
            disabled={!canGoBack}
            aria-label="Back"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            className={`${styles.navButton} ${!canGoForward ? styles.disabled : ""}`}
            onClick={onForward}
            disabled={!canGoForward}
            aria-label="Forward"
          >
            <ChevronRight size={14} />
          </button>
        </div>
        <Heading level={1} size="md" weight="semibold">
          {title}
        </Heading>
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
