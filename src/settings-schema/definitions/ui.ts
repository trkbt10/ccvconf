/**
 * UI・表示設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const uiSettings = {
  statusLine: defineSetting({
    key: "statusLine",
    label: "Status Line",
    description:
      "セッション中にコンテキスト情報を表示するカスタムステータスライン。スクリプトを指定すると、その出力がステータスラインに表示されます。",
    valueType: {
      kind: "command-object",
      properties: {
        type: { kind: "enum", options: ["command"] as const },
        command: { kind: "string" },
        padding: { kind: "number", default: 0 },
      },
    },
    category: "ui",
    scopes: ["managed", "user", "project", "local"],
    example: '{"type": "command", "command": "~/.claude/statusline.sh"}',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  alwaysThinkingEnabled: defineSetting({
    key: "alwaysThinkingEnabled",
    label: "Always Thinking Enabled",
    description:
      "拡張思考（Extended Thinking）をデフォルトで有効化します。複雑な推論タスクでより詳細な思考プロセスが出力されます。",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "ui",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  showTurnDuration: defineSetting({
    key: "showTurnDuration",
    label: "Show Turn Duration",
    description: '応答後にターン所要時間を表示します（例: "Cooked for 1m 6s"）。処理時間の把握に役立ちます。',
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "ui",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  spinnerTipsEnabled: defineSetting({
    key: "spinnerTipsEnabled",
    label: "Spinner Tips Enabled",
    description:
      "Claude が作業中にスピナーにヒントやキーボードショートカットを表示します。無効にするとスピナーのみ表示されます。",
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "ui",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  terminalProgressBarEnabled: defineSetting({
    key: "terminalProgressBarEnabled",
    label: "Terminal Progress Bar",
    description: "対応ターミナル（iTerm2 等）でプログレスバーを表示します。処理の進行状況を視覚的に確認できます。",
    valueType: {
      kind: "boolean",
      default: true,
    },
    category: "ui",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  fileSuggestion: defineSetting({
    key: "fileSuggestion",
    label: "File Suggestion",
    description:
      "@ ファイルオートコンプリート用のカスタムスクリプト。スクリプトは stdin で JSON（query フィールド）を受け取り、改行区切りでファイルパスを出力します（最大 15 件）。",
    valueType: {
      kind: "command-object",
      properties: {
        type: { kind: "enum", options: ["command"] as const },
        command: { kind: "string" },
      },
    },
    category: "ui",
    scopes: ["managed", "user", "project", "local"],
    example: '{"type": "command", "command": "~/.claude/file-suggest.sh"}',
    docUrl: "https://code.claude.com/docs/en/settings#file-suggestion-settings",
  }),
} as const;
