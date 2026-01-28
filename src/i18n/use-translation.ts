/**
 * i18n hooks
 */

import { useContext } from "react";
import { I18nContext, type I18nContextValue } from "./context.tsx";
import type { Locale, SettingTranslation, CategoryTranslation } from "./types.ts";

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}

export function useLocale(): Locale {
  return useI18n().locale;
}

export function useSetLocale(): (locale: Locale) => void {
  return useI18n().setLocale;
}

export function useTranslations() {
  return useI18n().t;
}

/**
 * Get translation for a specific setting key
 * Falls back to the key itself if translation is not found
 */
export function useSettingTranslation(key: string): SettingTranslation {
  const { t } = useI18n();
  return (
    t.settings[key] ?? {
      label: key,
      description: "",
    }
  );
}

/**
 * Get translation for a specific category
 * Falls back to the category key itself if translation is not found
 */
export function useCategoryTranslation(category: string): CategoryTranslation {
  const { t } = useI18n();
  return (
    t.categories[category] ?? {
      label: category,
      description: "",
    }
  );
}
