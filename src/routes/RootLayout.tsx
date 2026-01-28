/**
 * ルートレイアウト - Window/Sidebar は固定、コンテンツ部分を Outlet で切り替え
 */

import { useState } from "react";
import { Outlet, useParams } from "react-router";
import { SettingsProvider } from "@/settings-state/settings-context.tsx";
import { Window, Sidebar, ContentArea, TitleBarActions } from "@/layout/index.ts";
import { ConfigPreview } from "@/preview/index.ts";
import { CATEGORIES, type SettingCategory, getCategoryInfo } from "@/settings-schema/category.ts";
import styles from "./RootLayout.module.css";

const validCategories = new Set(CATEGORIES.map((c) => c.category));

function isValidCategory(category: string | undefined): category is SettingCategory {
  return category !== undefined && validCategories.has(category as SettingCategory);
}

function RootLayoutContent() {
  const { category } = useParams<{ category: string }>();
  const [showPreview, setShowPreview] = useState(false);

  const activeCategory = isValidCategory(category) ? category : "general";
  const categoryInfo = getCategoryInfo(activeCategory);

  return (
    <Window>
      <Sidebar activeCategory={activeCategory} />
      <ContentArea
        title={categoryInfo.label}
        actions={<TitleBarActions showPreview={showPreview} onTogglePreview={() => setShowPreview(!showPreview)} />}
        rightPanel={showPreview ? <ConfigPreview /> : undefined}
      >
        <Outlet />
      </ContentArea>
    </Window>
  );
}

export function RootLayout() {
  return (
    <div className={styles.root}>
      <SettingsProvider>
        <RootLayoutContent />
      </SettingsProvider>
    </div>
  );
}
