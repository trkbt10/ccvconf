/**
 * 一般設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const generalSettings = {
  language: defineSetting({
    key: "language",
    label: "Language",
    description: "Claude の応答言語を指定します。言語名を英語で指定してください（例: japanese, spanish, french）。",
    valueType: {
      kind: "string",
      placeholder: "japanese",
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: '"japanese"',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  outputStyle: defineSetting({
    key: "outputStyle",
    label: "Output Style",
    description:
      "システムプロンプトのスタイルを調整します。応答の詳細度や説明方法に影響します（例: Explanatory, Concise）。",
    valueType: {
      kind: "string",
      placeholder: "Explanatory",
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: '"Explanatory"',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  cleanupPeriodDays: defineSetting({
    key: "cleanupPeriodDays",
    label: "Cleanup Period (Days)",
    description:
      "非アクティブなセッションを自動削除するまでの日数。0 を設定すると即時削除されます。デフォルトは 30 日です。",
    valueType: {
      kind: "number",
      default: 30,
      min: 0,
      max: 365,
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: "30",
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  autoUpdatesChannel: defineSetting({
    key: "autoUpdatesChannel",
    label: "Auto Updates Channel",
    description: "自動更新のリリースチャネル。stable は 1 週間経過した安定版、latest は最新リリースを使用します。",
    valueType: {
      kind: "enum",
      options: ["stable", "latest"],
      default: "latest",
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: '"stable"',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  plansDirectory: defineSetting({
    key: "plansDirectory",
    label: "Plans Directory",
    description: "プランファイルを保存するディレクトリ。プロジェクトルートからの相対パスで指定します。",
    valueType: {
      kind: "string",
      placeholder: "./plans",
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: '"./plans"',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  respectGitignore: defineSetting({
    key: "respectGitignore",
    label: "Respect .gitignore",
    description:
      "@ ファイルピッカーが .gitignore パターンを尊重するかどうか。無効にすると gitignore されたファイルも候補に表示されます。",
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "general",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),
} as const;
