/**
 * i18n Context
 */

import { createContext, useState, useCallback, useMemo, type ReactNode } from "react";
import type { Locale, Translations } from "./types.ts";
import { en, ja } from "./locales/index.ts";

const locales: Record<Locale, Translations> = { en, ja };

function detectLocale(): Locale {
  if (typeof navigator === "undefined") {
    return "en";
  }
  const lang = navigator.language.split("-")[0];
  if (lang === "ja") {
    return "ja";
  }
  return "en";
}

export type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
};

export const I18nContext = createContext<I18nContextValue | null>(null);

type I18nProviderProps = {
  children: ReactNode;
  defaultLocale?: Locale;
};

export function I18nProvider({ children, defaultLocale }: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale ?? detectLocale());

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
  }, []);

  const value = useMemo(
    (): I18nContextValue => ({
      locale,
      setLocale,
      t: locales[locale],
    }),
    [locale, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
