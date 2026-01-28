/**
 * ホームページ - Ghostty Config のホーム画面風
 */

import { useState } from "react";
import { type SettingCategory, getSortedCategories } from "@/settings-schema/category.ts";
import { SettingsProvider, useSettingsContext } from "@/settings-state/settings-context.tsx";
import { Window, Sidebar, ContentArea } from "@/layout/index.ts";
import { SettingsList } from "@/editor-controls/index.ts";
import styles from "./HomePage.module.css";

function HomeContent() {
  const { state } = useSettingsContext();
  const categories = getSortedCategories();
  const [activeCategory, setActiveCategory] = useState<SettingCategory>(categories[0]?.category ?? "general");

  return (
    <Window>
      <Sidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <ContentArea title={categories.find((c) => c.category === activeCategory)?.label ?? "Settings"}>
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
