/**
 * アプリケーション設定ポップオーバー
 */

import { useRef, useEffect, type RefObject } from "react";
import { useAppSettings } from "./context.tsx";
import type { Locale } from "@/i18n/types.ts";
import { Text } from "@/components/typography/index.ts";
import styles from "./AppSettingsPopover.module.css";

type AppSettingsPopoverProps = {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

const LANGUAGE_OPTIONS: { value: Locale; label: string }[] = [
  { value: "en", label: "English" },
  { value: "ja", label: "日本語" },
];

export function AppSettingsPopover({ isOpen, onClose, triggerRef }: AppSettingsPopoverProps) {
  const { locale, setLocale } = useAppSettings();
  const popoverRef = useRef<HTMLDivElement>(null);

  const handleLocaleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value as Locale;
    setLocale(newLocale);
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        popoverRef.current &&
        !popoverRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) {
    return null;
  }

  return (
    <div ref={popoverRef} className={styles.popover} role="dialog" aria-modal="true" aria-label="App Settings">
      <div className={styles.header}>
        <Text size="sm" weight="semibold">
          App Settings
        </Text>
      </div>
      <div className={styles.content}>
        <div className={styles.field}>
          <label htmlFor="language-select" className={styles.label}>
            <Text size="sm" color="secondary">
              Language
            </Text>
          </label>
          <select id="language-select" className={styles.select} value={locale} onChange={handleLocaleChange}>
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
