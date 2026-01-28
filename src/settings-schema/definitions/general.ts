/**
 * 一般設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const generalSettings = {
  model: defineSetting({
    key: "model",
    label: "Model",
    description: "使用するモデルを指定します",
    valueType: {
      kind: "string",
      placeholder: "claude-sonnet-4-20250514",
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: '"claude-sonnet-4-20250514"',
  }),

  language: defineSetting({
    key: "language",
    label: "Language",
    description: "応答言語を指定します（例: japanese, spanish）",
    valueType: {
      kind: "string",
      placeholder: "japanese",
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: '"japanese"',
  }),

  outputStyle: defineSetting({
    key: "outputStyle",
    label: "Output Style",
    description: "システムプロンプトのスタイルを調整します（例: Explanatory）",
    valueType: {
      kind: "string",
      placeholder: "Explanatory",
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: '"Explanatory"',
  }),

  cleanupPeriodDays: defineSetting({
    key: "cleanupPeriodDays",
    label: "Cleanup Period (Days)",
    description: "古いセッションを自動削除するまでの日数。0 で即時削除。",
    valueType: {
      kind: "number",
      default: 30,
      min: 0,
      max: 365,
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: "30",
  }),

  autoUpdatesChannel: defineSetting({
    key: "autoUpdatesChannel",
    label: "Auto Updates Channel",
    description: "自動更新のリリースチャネル",
    valueType: {
      kind: "enum",
      options: ["stable", "latest"],
      default: "latest",
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: '"stable"',
  }),

  apiKeyHelper: defineSetting({
    key: "apiKeyHelper",
    label: "API Key Helper",
    description: "認証値を生成するカスタムスクリプトのパス",
    valueType: {
      kind: "string",
      placeholder: "~/.claude/api-key-helper.sh",
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: '"~/.claude/api-key-helper.sh"',
  }),

  plansDirectory: defineSetting({
    key: "plansDirectory",
    label: "Plans Directory",
    description: "プランファイルを保存するディレクトリ",
    valueType: {
      kind: "string",
      placeholder: "~/.claude/plans",
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: '"~/.claude/plans"',
  }),

  respectGitignore: defineSetting({
    key: "respectGitignore",
    label: "Respect .gitignore",
    description: "@ ファイルピッカーが .gitignore を尊重するかどうか",
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
  }),
} as const;
