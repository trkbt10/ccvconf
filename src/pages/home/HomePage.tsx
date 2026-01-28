/**
 * ホームページ - Ghostty Config のホーム画面風
 */

import { useState } from "react";
import { type SettingCategory, getSortedCategories } from "@/settings-schema/category.ts";
import { SettingsProvider, useSettingsContext } from "@/settings-state/settings-context.tsx";
import { Window, Sidebar, ContentArea, TitleBarActions } from "@/layout/index.ts";
import { ConfigPreview } from "@/preview/index.ts";
import { SettingsList } from "@/editor-controls/index.ts";
import styles from "./HomePage.module.css";

function HomeContent() {
  const { state } = useSettingsContext();
  const categories = getSortedCategories();
  const [activeCategory, setActiveCategory] = useState<SettingCategory>(categories[0]?.category ?? "general");
  const [showPreview, setShowPreview] = useState(false);

  return (
    <Window>
      <Sidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <ContentArea
        title={categories.find((c) => c.category === activeCategory)?.label ?? "Settings"}
        actions={<TitleBarActions showPreview={showPreview} onTogglePreview={() => setShowPreview(!showPreview)} />}
        rightPanel={showPreview ? <ConfigPreview /> : undefined}
      >
        <SettingsList category={activeCategory} scope={state.activeScope} />
      </ContentArea>
    </Window>
  );
}

export function HomePage() {
  return (
    <div className={styles.page}>
      <SettingsProvider>
        <HomeContent />
      </SettingsProvider>
    </div>
  );
}
