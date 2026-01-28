/**
 * Ghostty Config 風サイドバー
 */

import { useState, useRef, type ReactElement } from "react";
import { Settings, Cpu, Shield, Terminal, Link2, Box, Tag, Puzzle, Server, Monitor, ExternalLink } from "lucide-react";
import { getSortedCategories, type SettingCategory } from "@/settings-schema/category.ts";
import { useCategoryTranslation } from "@/i18n/index.ts";
import { Heading, Text } from "@/components/typography/index.ts";
import { AppSettingsPopover } from "@/app-settings/index.ts";
import styles from "./Sidebar.module.css";

type SidebarProps = {
  activeCategory: SettingCategory;
  onCategoryChange: (category: SettingCategory) => void;
};

const CATEGORY_ICONS: Record<SettingCategory, ReactElement> = {
  general: <Settings size={18} />,
  model: <Cpu size={18} />,
  permissions: <Shield size={18} />,
  environment: <Terminal size={18} />,
  hooks: <Link2 size={18} />,
  sandbox: <Box size={18} />,
  attribution: <Tag size={18} />,
  plugins: <Puzzle size={18} />,
  mcp: <Server size={18} />,
  ui: <Monitor size={18} />,
};

export function Sidebar({ activeCategory, onCategoryChange }: SidebarProps) {
  const categories = getSortedCategories();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const settingsButtonRef = useRef<HTMLButtonElement>(null);

  const handleSettingsClick = () => {
    setIsSettingsOpen((prev) => !prev);
  };

  const handleSettingsClose = () => {
    setIsSettingsOpen(false);
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.logo}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="url(#logo-gradient)" />
            <path
              d="M8 16C8 11.58 11.58 8 16 8V12C13.79 12 12 13.79 12 16C12 18.21 13.79 20 16 20V24C11.58 24 8 20.42 8 16Z"
              fill="white"
            />
            <path d="M16 8C20.42 8 24 11.58 24 16H20C20 13.79 18.21 12 16 12V8Z" fill="white" fillOpacity="0.6" />
            <path d="M24 16C24 20.42 20.42 24 16 24V20C18.21 20 20 18.21 20 16H24Z" fill="white" fillOpacity="0.6" />
            <defs>
              <linearGradient id="logo-gradient" x1="0" y1="0" x2="32" y2="32">
                <stop stopColor="#d97706" />
                <stop offset="1" stopColor="#ea580c" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className={styles.brandText}>
          <Heading level={1} size="md" weight="semibold" as="span" className={styles.brandName}>
            Claude Code
          </Heading>
          <Text size="xs" color="tertiary" as="span">
            Settings Editor
          </Text>
        </div>
      </div>

      <nav className={styles.nav}>
        {categories.map((cat) => (
          <CategoryNavItem
            key={cat.category}
            category={cat.category}
            icon={CATEGORY_ICONS[cat.category]}
            isActive={activeCategory === cat.category}
            onClick={() => onCategoryChange(cat.category)}
          />
        ))}
      </nav>

      <div className={styles.footer}>
        <a
          href="https://docs.anthropic.com/en/docs/claude-code"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.footerLink}
        >
          <ExternalLink size={16} />
          <span>Documentation</span>
        </a>
        <button
          ref={settingsButtonRef}
          className={styles.settingsButton}
          onClick={handleSettingsClick}
          aria-label="App Settings"
          aria-expanded={isSettingsOpen}
        >
          <Settings size={16} />
        </button>
        <AppSettingsPopover isOpen={isSettingsOpen} onClose={handleSettingsClose} triggerRef={settingsButtonRef} />
      </div>
    </aside>
  );
}

type CategoryNavItemProps = {
  category: SettingCategory;
  icon: ReactElement;
  isActive: boolean;
  onClick: () => void;
};

function CategoryNavItem({ category, icon, isActive, onClick }: CategoryNavItemProps) {
  const translation = useCategoryTranslation(category);

  return (
    <button className={`${styles.navItem} ${isActive ? styles.active : ""}`} onClick={onClick}>
      {icon}
      <span>{translation.label}</span>
    </button>
  );
}
