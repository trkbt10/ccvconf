/**
 * ルートレイアウト - Outlet でページを切り替え、view-transition を適用
 *
 * react-router v7 では Link や navigate に viewTransition オプションを指定することで
 * 自動的に View Transitions API を使用してページ遷移アニメーションが適用される
 */

import { Outlet } from "react-router";
import styles from "./RootLayout.module.css";

export function RootLayout() {
  return (
    <div className={styles.root}>
      <div
        className={styles.content}
        style={{
          viewTransitionName: "page-content",
        }}
      >
        <Outlet />
      </div>
    </div>
  );
}
