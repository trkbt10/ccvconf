/**
 * 設定ページ - URLパラメータでカテゴリを管理
 */

import { useState } from "react";
import { Navigate, useParams } from "react-router";
import { CATEGORIES, type SettingCategory, getCategoryInfo } from "@/settings-schema/category.ts";
import { SettingsProvider, useSettingsContext } from "@/settings-state/settings-context.tsx";
import { Window, Sidebar, ContentArea, TitleBarActions } from "@/layout/index.ts";
import { ConfigPreview } from "@/preview/index.ts";
import { SettingsList } from "@/editor-controls/index.ts";
import styles from "./SettingsPage.module.css";

const validCategories = new Set(CATEGORIES.map((c) => c.category));

function isValidCategory(category: string): category is SettingCategory {
  return validCategories.has(category as SettingCategory);
}

function SettingsContent() {
  const { category } = useParams<{ category: string }>();
  const { state } = useSettingsContext();
  const [showPreview, setShowPreview] = useState(false);

  if (!category || !isValidCategory(category)) {
    return <Navigate to="/general" replace />;
  }

  const categoryInfo = getCategoryInfo(category);

  return (
    <Window>
      <Sidebar activeCategory={category} />
      <ContentArea
        title={categoryInfo.label}
        actions={<TitleBarActions showPreview={showPreview} onTogglePreview={() => setShowPreview(!showPreview)} />}
        rightPanel={showPreview ? <ConfigPreview /> : undefined}
      >
        <SettingsList category={category} scope={state.activeScope} />
      </ContentArea>
    </Window>
  );
}

export function SettingsPage() {
  return (
    <div className={styles.page}>
      <SettingsProvider>
        <SettingsContent />
      </SettingsProvider>
    </div>
  );
}
