/**
 * ルートレイアウト - Outlet でページを切り替え、view-transition を適用
 */

import { Outlet, useLocation, useNavigation } from "react-router";
import { useEffect } from "react";
import styles from "./RootLayout.module.css";

export function RootLayout() {
  const location = useLocation();
  const navigation = useNavigation();
  const isNavigating = navigation.state === "loading";

  useEffect(() => {
    // ナビゲーション時に view transition をトリガー
    if (!document.startViewTransition) {
      return;
    }
  }, [location.pathname]);

  return (
    <div className={styles.root}>
      <div
        className={styles.content}
        style={{
          viewTransitionName: "page-content",
        }}
      >
        {isNavigating ? (
          <div className={styles.loading}>Loading...</div>
        ) : (
          <Outlet />
        )}
      </div>
    </div>
  );
}
