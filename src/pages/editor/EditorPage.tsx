/**
 * メイン設定エディタページ - Ghostty Config 風デザイン
 */

import { useState } from "react";
import { type SettingCategory, getSortedCategories, getCategoryInfo } from "@/settings-schema/category.ts";
import { SettingsProvider, useSettingsContext } from "@/settings-state/settings-context.tsx";
import { Window, Sidebar, ContentArea } from "@/layout/index.ts";
import { SettingsList } from "@/editor-controls/index.ts";
import styles from "./EditorPage.module.css";

function EditorContent() {
  const { state } = useSettingsContext();
  const categories = getSortedCategories();

  const [activeCategory, setActiveCategory] = useState<SettingCategory>(categories[0]?.category ?? "general");

  const categoryInfo = getCategoryInfo(activeCategory);

  return (
    <Window>
      <Sidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <ContentArea title={categoryInfo.label}>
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
