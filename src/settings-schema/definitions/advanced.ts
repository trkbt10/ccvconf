/**
 * 高度な設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const advancedSettings = {
  richTextFormatting: defineSetting({
    key: "richTextFormatting",
    label: "Rich Text Formatting",
    description: "リッチテキスト（マークダウン）フォーマットを有効化",
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "advanced",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
  }),

  terminalOutputLineLimit: defineSetting({
    key: "terminalOutputLineLimit",
    label: "Terminal Output Line Limit",
    description: "ターミナル出力の最大行数",
    valueType: {
      kind: "number",
      default: 500,
      min: 100,
      max: 10000,
    },
    category: "advanced",
    scopes: ["managed", "user", "project", "local"],
    example: "500",
  }),

  verbose: defineSetting({
    key: "verbose",
    label: "Verbose",
    description: "詳細なログ出力を有効化",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "advanced",
    scopes: ["managed", "user", "project", "local"],
    example: "false",
  }),

  debugMode: defineSetting({
    key: "debugMode",
    label: "Debug Mode",
    description: "デバッグモードを有効化（開発者向け）",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "advanced",
    scopes: ["user", "local"],
    example: "false",
  }),

  experimentalFeatures: defineSetting({
    key: "experimentalFeatures",
    label: "Experimental Features",
    description: "有効にする実験的機能のリスト",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "advanced",
    scopes: ["managed", "user", "project", "local"],
    example: '["feature1", "feature2"]',
  }),

  maxTurns: defineSetting({
    key: "maxTurns",
    label: "Max Turns",
    description: "エージェントの最大ターン数",
    valueType: {
      kind: "number",
      min: 1,
      max: 1000,
    },
    category: "advanced",
    scopes: ["managed", "user", "project", "local"],
    example: "100",
  }),

  commandTimeout: defineSetting({
    key: "commandTimeout",
    label: "Command Timeout (ms)",
    description: "Bash コマンドのタイムアウト（ミリ秒）",
    valueType: {
      kind: "number",
      default: 120000,
      min: 1000,
      max: 600000,
    },
    category: "advanced",
    scopes: ["managed", "user", "project", "local"],
    example: "120000",
  }),

  cacheEnabled: defineSetting({
    key: "cacheEnabled",
    label: "Cache Enabled",
    description: "プロンプトキャッシュを有効化",
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "advanced",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
  }),
} as const;
