/**
 * アプリケーション設定のコンテキスト
 * localStorage による永続化
 */

import { createContext, useState, useCallback, useMemo, useContext, type ReactNode } from "react";
import type { Locale } from "@/i18n/types.ts";

const STORAGE_KEY = "app-settings";

type AppSettings = {
  locale: Locale;
};

const DEFAULT_SETTINGS: AppSettings = {
  locale: "en",
};

function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") {
    return "en";
  }
  const lang = navigator.language.split("-")[0];
  if (lang === "ja") {
    return "ja";
  }
  return "en";
}

function loadSettings(): AppSettings {
  if (typeof localStorage === "undefined") {
    return { ...DEFAULT_SETTINGS, locale: detectBrowserLocale() };
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as Partial<AppSettings>;
      return {
        locale: parsed.locale ?? detectBrowserLocale(),
      };
    }
  } catch (e: unknown) {
    console.warn("Failed to load app settings from localStorage:", e);
  }
  return { ...DEFAULT_SETTINGS, locale: detectBrowserLocale() };
}

function saveSettings(settings: AppSettings): void {
  if (typeof localStorage === "undefined") {
    return;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (e: unknown) {
    console.warn("Failed to save app settings to localStorage:", e);
  }
}

export type AppSettingsContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const AppSettingsContext = createContext<AppSettingsContextValue | null>(null);

type AppSettingsProviderProps = {
  children: ReactNode;
};

export function AppSettingsProvider({ children }: AppSettingsProviderProps) {
  const [settings, setSettings] = useState<AppSettings>(loadSettings);

  const setLocale = useCallback((locale: Locale) => {
    setSettings((prev) => {
      const next = { ...prev, locale };
      saveSettings(next);
      return next;
    });
  }, []);

  const value = useMemo(
    (): AppSettingsContextValue => ({
      locale: settings.locale,
      setLocale,
    }),
    [settings.locale, setLocale]
  );

  return <AppSettingsContext.Provider value={value}>{children}</AppSettingsContext.Provider>;
}

export function useAppSettings(): AppSettingsContextValue {
  const context = useContext(AppSettingsContext);
  if (context === null) {
    throw new Error("useAppSettings must be used within an AppSettingsProvider");
  }
  return context;
}
