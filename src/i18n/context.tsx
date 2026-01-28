/**
 * i18n Context
 */

import { createContext, useMemo, type ReactNode } from "react";
import type { Locale, Translations } from "./types.ts";
import { en, ja } from "./locales/index.ts";
import { useAppSettings } from "@/app-settings/index.ts";

const locales: Record<Locale, Translations> = { en, ja };

export type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
};

export const I18nContext = createContext<I18nContextValue | null>(null);

type I18nProviderProps = {
  children: ReactNode;
};

export function I18nProvider({ children }: I18nProviderProps) {
  const appSettings = useAppSettings();

  const value = useMemo(
    (): I18nContextValue => ({
      locale: appSettings.locale,
      setLocale: appSettings.setLocale,
      t: locales[appSettings.locale],
    }),
    [appSettings.locale, appSettings.setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
