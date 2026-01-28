/**
 * macOS 風ウィンドウコンポーネント
 */

import type { ReactNode } from "react";
import styles from "./Window.module.css";

type WindowProps = {
  children: ReactNode;
};

export function Window({ children }: WindowProps) {
  return (
    <div className={styles.window}>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
