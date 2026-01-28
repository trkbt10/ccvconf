/**
 * 設定カテゴリ定義
 */

export type SettingCategory =
  | "general"
  | "permissions"
  | "environment"
  | "hooks"
  | "sandbox"
  | "attribution"
  | "model"
  | "plugins"
  | "mcp"
  | "ui"
  | "advanced";

export type CategoryInfo = {
  readonly category: SettingCategory;
  readonly label: string;
  readonly description: string;
  readonly order: number;
};

export const CATEGORIES: readonly CategoryInfo[] = [
  {
    category: "general",
    label: "General",
    description: "基本的な設定",
    order: 0,
  },
  {
    category: "model",
    label: "Model",
    description: "モデル関連の設定",
    order: 1,
  },
  {
    category: "permissions",
    label: "Permissions",
    description: "ツールの実行権限設定",
    order: 2,
  },
  {
    category: "environment",
    label: "Environment",
    description: "環境変数の設定",
    order: 3,
  },
  {
    category: "hooks",
    label: "Hooks",
    description: "ツール実行前後のフック設定",
    order: 4,
  },
  {
    category: "sandbox",
    label: "Sandbox",
    description: "サンドボックス設定",
    order: 5,
  },
  {
    category: "attribution",
    label: "Attribution",
    description: "帰属表示の設定",
    order: 6,
  },
  {
    category: "plugins",
    label: "Plugins",
    description: "プラグイン関連の設定",
    order: 7,
  },
  {
    category: "mcp",
    label: "MCP",
    description: "MCP サーバー設定",
    order: 8,
  },
  {
    category: "ui",
    label: "UI",
    description: "表示・インターフェース設定",
    order: 9,
  },
  {
    category: "advanced",
    label: "Advanced",
    description: "高度な設定",
    order: 10,
  },
] as const;

export function getCategoryInfo(category: SettingCategory): CategoryInfo {
  const info = CATEGORIES.find((c) => c.category === category);
  if (!info) {
    throw new Error(`Unknown category: ${category}`);
  }
  return info;
}

export function getSortedCategories(): CategoryInfo[] {
  return [...CATEGORIES].sort((a, b) => a.order - b.order);
}
