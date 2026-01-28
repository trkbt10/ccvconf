/**
 * Ghostty Config 風サイドバー
 */

import { useState, useRef, type ReactElement } from "react";
import { Link } from "react-router";
import { Settings, Cpu, Shield, Terminal, Link2, Box, Tag, Puzzle, Server, Monitor, ExternalLink } from "lucide-react";
import { getSortedCategories, type SettingCategory } from "@/settings-schema/category.ts";
import { useCategoryTranslation } from "@/i18n/index.ts";
import { Heading, Text } from "@/components/typography/index.ts";
import { AppSettingsPopover } from "@/app-settings/index.ts";
import { CrabLogo } from "@/components/CrabLogo.tsx";
import styles from "./Sidebar.module.css";

type SidebarProps = {
  activeCategory: SettingCategory;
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

export function Sidebar({ activeCategory }: SidebarProps) {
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
          <CrabLogo size={32} />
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
};

function CategoryNavItem({ category, icon, isActive }: CategoryNavItemProps) {
  const translation = useCategoryTranslation(category);

  return (
    <Link to={`/${category}`} viewTransition className={`${styles.navItem} ${isActive ? styles.active : ""}`}>
      {icon}
      <span>{translation.label}</span>
    </Link>
  );
}
