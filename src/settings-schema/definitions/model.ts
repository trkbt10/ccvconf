/**
 * モデル関連設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const modelSettings = {
  model: defineSetting({
    key: "model",
    label: "Model",
    description: "使用するモデルを指定します",
    valueType: {
      kind: "string",
      placeholder: "claude-sonnet-4-20250514",
    },
    category: "model",
    scopes: ["managed", "user", "project", "local"],
    example: '"claude-sonnet-4-20250514"',
  }),

  smallFastModel: defineSetting({
    key: "smallFastModel",
    label: "Small Fast Model",
    description: "軽量タスク用の高速モデル",
    valueType: {
      kind: "string",
      placeholder: "claude-haiku-3-5-20241022",
    },
    category: "model",
    scopes: ["managed", "user", "project", "local"],
    example: '"claude-haiku-3-5-20241022"',
  }),

  apiProvider: defineSetting({
    key: "apiProvider",
    label: "API Provider",
    description: "API プロバイダー（Anthropic, Bedrock, Vertex など）",
    valueType: {
      kind: "enum",
      options: ["anthropic", "bedrock", "vertex"],
      default: "anthropic",
    },
    category: "model",
    scopes: ["managed", "user", "project", "local"],
    example: '"anthropic"',
  }),

  primaryApiKey: defineSetting({
    key: "primaryApiKey",
    label: "Primary API Key",
    description: "Anthropic API キー（環境変数より優先）",
    valueType: {
      kind: "string",
      placeholder: "sk-ant-...",
    },
    category: "model",
    scopes: ["managed", "user"],
    example: '"sk-ant-..."',
  }),

  apiKeyHelper: defineSetting({
    key: "apiKeyHelper",
    label: "API Key Helper",
    description: "認証値を生成するカスタムスクリプトのパス",
    valueType: {
      kind: "string",
      placeholder: "~/.claude/api-key-helper.sh",
    },
    category: "model",
    scopes: ["managed", "user", "project", "local"],
    example: '"~/.claude/api-key-helper.sh"',
  }),

  preferredNotificationChannel: defineSetting({
    key: "preferredNotificationChannel",
    label: "Preferred Notification Channel",
    description: "通知の優先チャネル",
    valueType: {
      kind: "enum",
      options: ["iterm2", "terminal_bell", "notifications_disabled"],
      default: "iterm2",
    },
    category: "model",
    scopes: ["managed", "user", "project", "local"],
    example: '"iterm2"',
  }),

  contextWindowTokens: defineSetting({
    key: "contextWindowTokens",
    label: "Context Window Tokens",
    description: "コンテキストウィンドウのトークン数制限",
    valueType: {
      kind: "number",
      min: 1000,
      max: 200000,
    },
    category: "model",
    scopes: ["managed", "user", "project", "local"],
    example: "128000",
  }),
} as const;
