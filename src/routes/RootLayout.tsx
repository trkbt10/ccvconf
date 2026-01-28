/**
 * ルートレイアウト - Outlet でページを切り替え
 *
 * react-router v7 では Link に viewTransition を指定することで
 * View Transitions API によるアニメーションが適用される
 */

import { Outlet } from "react-router";
import styles from "./RootLayout.module.css";

export function RootLayout() {
  return (
    <div className={styles.root}>
      <Outlet />
    </div>
  );
}
