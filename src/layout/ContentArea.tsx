/**
 * メインコンテンツエリア
 */

import type { ReactNode } from "react";
import { TitleBar } from "./TitleBar.tsx";
import styles from "./ContentArea.module.css";

type ContentAreaProps = {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
  rightPanel?: ReactNode;
};

export function ContentArea({ title, children, actions, rightPanel }: ContentAreaProps) {
  return (
    <div className={styles.content}>
      <TitleBar title={title} actions={actions} />
      <div className={styles.mainArea}>
        <div className={styles.body} style={{ viewTransitionName: "settings-body" }}>
          {children}
        </div>
        {rightPanel && <div className={styles.rightPanel}>{rightPanel}</div>}
      </div>
    </div>
  );
}
