/**
 * メインコンテンツエリア
 */

import type { ReactNode } from "react";
import { TitleBar } from "./TitleBar.tsx";
import styles from "./ContentArea.module.css";

type ContentAreaProps = {
  title: string;
  children: ReactNode;
};

export function ContentArea({ title, children }: ContentAreaProps) {
  return (
    <div className={styles.content}>
      <TitleBar title={title} />
      <div className={styles.body}>{children}</div>
    </div>
  );
}
