/**
 * 設定コンテンツ - カテゴリに応じた設定リストを表示
 * Window/Sidebar は RootLayout が管理
 */

import { Navigate, useParams } from "react-router";
import { CATEGORIES, type SettingCategory } from "@/settings-schema/category.ts";
import { useSettingsContext } from "@/settings-state/settings-context.tsx";
import { SettingsList } from "@/editor-controls/index.ts";

const validCategories = new Set(CATEGORIES.map((c) => c.category));

function isValidCategory(category: string): category is SettingCategory {
  return validCategories.has(category as SettingCategory);
}

export function SettingsPage() {
  const { category } = useParams<{ category: string }>();
  const { state } = useSettingsContext();

  if (!category || !isValidCategory(category)) {
    return <Navigate to="/general" replace />;
  }

  return <SettingsList category={category} scope={state.activeScope} />;
}
