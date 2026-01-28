/**
 * Plugins 設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const pluginsSettings = {
  enabledPlugins: defineSetting({
    key: "enabledPlugins",
    label: "Enabled Plugins",
    description: 'プラグインの有効/無効状態（形式: "name@marketplace": true/false）',
    valueType: {
      kind: "key-value",
      keyPlaceholder: "plugin@marketplace",
      valuePlaceholder: "true/false",
    },
    category: "plugins",
    scopes: ["user", "project", "local"],
    example: '{"my-plugin@default": true}',
  }),

  extraKnownMarketplaces: defineSetting({
    key: "extraKnownMarketplaces",
    label: "Extra Known Marketplaces",
    description: "利用可能にする追加のプラグインマーケットプレイス",
    valueType: {
      kind: "key-value",
      keyPlaceholder: "marketplace-id",
      valuePlaceholder: "marketplace-url",
    },
    category: "plugins",
    scopes: ["project"],
    example: '{"custom": "https://plugins.example.com"}',
  }),

  strictKnownMarketplaces: defineSetting({
    key: "strictKnownMarketplaces",
    label: "Strict Known Marketplaces (Managed)",
    description: "許可するプラグインマーケットプレイスソースの許可リスト（managed only）",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "plugins",
    scopes: ["managed"],
    example: '["official", "company"]',
  }),
} as const;
