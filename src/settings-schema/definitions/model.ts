/**
 * モデル関連設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const modelSettings = {
  model: defineSetting({
    key: "model",
    label: "Model",
    description:
      "デフォルトモデルを上書きします。モデルエイリアス（sonnet, opus, haiku, opusplan）またはフルモデル名を指定できます。opusplan はプランモードで Opus、実行時に Sonnet を使用します。",
    valueType: {
      kind: "string",
      placeholder: "claude-sonnet-4-20250514",
    },
    category: "model",
    scopes: ["managed", "user", "project", "local"],
    example: '"claude-sonnet-4-20250514"',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  apiKeyHelper: defineSetting({
    key: "apiKeyHelper",
    label: "API Key Helper",
    description:
      "認証値を生成するカスタムスクリプトのパス。生成された値は X-Api-Key および Authorization: Bearer ヘッダーとして送信されます。",
    valueType: {
      kind: "string",
      placeholder: "/bin/generate_temp_api_key.sh",
    },
    category: "model",
    scopes: ["managed", "user", "project", "local"],
    example: '"/bin/generate_temp_api_key.sh"',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  forceLoginMethod: defineSetting({
    key: "forceLoginMethod",
    label: "Force Login Method",
    description: "ログイン方法を強制します。claudeai（Claude.ai）または console（Anthropic Console）を指定します。",
    valueType: {
      kind: "enum",
      options: ["claudeai", "console"],
    },
    category: "model",
    scopes: ["managed"],
    example: '"claudeai"',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  forceLoginOrgUUID: defineSetting({
    key: "forceLoginOrgUUID",
    label: "Force Login Org UUID",
    description: "ログイン時に使用する組織UUIDを強制します。",
    valueType: {
      kind: "string",
      placeholder: "org-uuid-here",
    },
    category: "model",
    scopes: ["managed"],
    example: '"12345678-1234-1234-1234-123456789abc"',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),
} as const;
