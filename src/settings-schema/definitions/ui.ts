/**
 * UI・表示設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const uiSettings = {
  statusLine: defineSetting({
    key: "statusLine",
    label: "Status Line",
    description: "カスタムステータスラインのコマンド設定",
    valueType: {
      kind: "object",
      properties: {
        type: { kind: "enum", options: ["command"] },
        command: { kind: "string" },
        padding: { kind: "number", default: 0 },
      },
    },
    category: "ui",
    scopes: ["managed", "user", "project", "local"],
    example: '{"type": "command", "command": "~/.claude/statusline.sh"}',
  }),

  alwaysThinkingEnabled: defineSetting({
    key: "alwaysThinkingEnabled",
    label: "Always Thinking Enabled",
    description: "拡張思考をデフォルトで有効化",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "ui",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
  }),

  showTurnDuration: defineSetting({
    key: "showTurnDuration",
    label: "Show Turn Duration",
    description: 'ターン所要時間を表示（例: "Cooked for 1m 6s"）',
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "ui",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
  }),

  spinnerTipsEnabled: defineSetting({
    key: "spinnerTipsEnabled",
    label: "Spinner Tips Enabled",
    description: "Claude 作業中にスピナーにヒントを表示",
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "ui",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
  }),

  terminalProgressBarEnabled: defineSetting({
    key: "terminalProgressBarEnabled",
    label: "Terminal Progress Bar",
    description: "対応ターミナルでプログレスバーを表示",
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "ui",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
  }),

  fileSuggestion: defineSetting({
    key: "fileSuggestion",
    label: "File Suggestion",
    description: "@ ファイルオートコンプリート用のカスタムスクリプト",
    valueType: {
      kind: "object",
      properties: {
        type: { kind: "enum", options: ["command"] },
        command: { kind: "string" },
      },
    },
    category: "ui",
    scopes: ["managed", "user", "project", "local"],
    example: '{"type": "command", "command": "~/.claude/file-suggest.sh"}',
  }),
} as const;
