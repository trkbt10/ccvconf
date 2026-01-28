/**
 * Plugins 設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const pluginsSettings = {
  enabledPlugins: defineSetting({
    key: "enabledPlugins",
    label: "Enabled Plugins",
    description:
      'プラグインの有効/無効状態を制御します。キーは "name@marketplace" 形式で、値は true（有効）または false（無効）を指定します。',
    valueType: {
      kind: "key-boolean",
      keyPlaceholder: "plugin@marketplace",
    },
    category: "plugins",
    scopes: ["user", "project", "local"],
    example: '{"formatter@acme-tools": true}',
    docUrl: "https://code.claude.com/docs/en/settings#plugin-settings",
  }),

  extraKnownMarketplaces: defineSetting({
    key: "extraKnownMarketplaces",
    label: "Extra Known Marketplaces",
    description:
      "チーム用の追加プラグインマーケットプレイスを定義します。GitHub、Git、URL、NPM、ファイル、ディレクトリなど様々なソースタイプをサポートします。",
    valueType: {
      kind: "key-value",
      keyPlaceholder: "marketplace-id",
      valuePlaceholder: '{"source": {"source": "github", "repo": "org/plugins"}}',
    },
    category: "plugins",
    scopes: ["project"],
    example: '{"acme-tools": {"source": {"source": "github", "repo": "acme-corp/claude-plugins", "ref": "main"}}}',
    docUrl: "https://code.claude.com/docs/en/settings#plugin-settings",
  }),

  strictKnownMarketplaces: defineSetting({
    key: "strictKnownMarketplaces",
    label: "Strict Known Marketplaces (Managed)",
    description:
      "許可するプラグインマーケットプレイスソースの許可リスト。管理者が組織内で承認済みのソースのみを許可するために使用します（managed 設定専用）。",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "plugins",
    scopes: ["managed"],
    example: '[{"source": "github", "repo": "acme-corp/plugins"}]',
    docUrl: "https://code.claude.com/docs/en/settings#plugin-settings",
  }),
} as const;
