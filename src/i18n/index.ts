/**
 * i18n module entry point
 */

export type { Locale, Translations, SettingTranslation, CategoryTranslation } from "./types.ts";
export { I18nContext, I18nProvider, type I18nContextValue } from "./context.tsx";
export {
  useI18n,
  useLocale,
  useSetLocale,
  useTranslations,
  useSettingTranslation,
  useCategoryTranslation,
} from "./use-translation.ts";
