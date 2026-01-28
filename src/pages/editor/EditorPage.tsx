/**
 * メイン設定エディタページ - Ghostty Config 風デザイン
 */

import { useState } from "react";
import { type SettingCategory, getSortedCategories, getCategoryInfo } from "@/settings-schema/category.ts";
import { SettingsProvider, useSettingsContext } from "@/settings-state/settings-context.tsx";
import { Window, Sidebar, ContentArea, TitleBarActions } from "@/layout/index.ts";
import { SettingsList } from "@/editor-controls/index.ts";
import { ConfigPreview } from "@/preview/index.ts";
import styles from "./EditorPage.module.css";

function EditorContent() {
  const { state } = useSettingsContext();
  const categories = getSortedCategories();

  const [activeCategory, setActiveCategory] = useState<SettingCategory>(categories[0]?.category ?? "general");
  const [showPreview, setShowPreview] = useState(false);

  const categoryInfo = getCategoryInfo(activeCategory);

  return (
    <Window>
      <Sidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <ContentArea
        title={categoryInfo.label}
        actions={<TitleBarActions showPreview={showPreview} onTogglePreview={() => setShowPreview(!showPreview)} />}
        rightPanel={showPreview ? <ConfigPreview /> : undefined}
      >
        <SettingsList category={activeCategory} scope={state.activeScope} />
      </ContentArea>
    </Window>
  );
}

export function EditorPage() {
  return (
    <div className={styles.page}>
      <SettingsProvider>
        <EditorContent />
      </SettingsProvider>
    </div>
  );
}
