/**
 * 権限設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const permissionsSettings = {
  "permissions.allow": defineSetting({
    key: "permissions.allow",
    label: "Allow Rules",
    description:
      "確認なしで常に許可するツールとパターン。評価順序: Deny → Ask → Allow（最初に一致したルールが適用）。ワイルドカード（*）やパスパターン（**）が使用可能です。",
    valueType: {
      kind: "permission-rules",
    },
    category: "permissions",
    scopes: ["managed", "user", "project", "local"],
    example: '["Bash(npm run lint)", "Bash(npm run test *)"]',
    docUrl: "https://code.claude.com/docs/en/settings#permission-settings",
  }),

  "permissions.ask": defineSetting({
    key: "permissions.ask",
    label: "Ask Rules",
    description:
      "実行前に確認を求めるツールとパターン。Allow ルールより優先されます。危険な可能性のある操作に確認ステップを追加できます。",
    valueType: {
      kind: "permission-rules",
    },
    category: "permissions",
    scopes: ["managed", "user", "project", "local"],
    example: '["Bash(git push *)"]',
    docUrl: "https://code.claude.com/docs/en/settings#permission-settings",
  }),

  "permissions.deny": defineSetting({
    key: "permissions.deny",
    label: "Deny Rules",
    description:
      "常に拒否するツールとパターン。最も優先度が高く、Allow や Ask ルールより先に評価されます。機密ファイルや危険なコマンドをブロックできます。",
    valueType: {
      kind: "permission-rules",
    },
    category: "permissions",
    scopes: ["managed", "user", "project", "local"],
    example: '["Bash(curl *)", "Read(./.env)", "Read(./secrets/**)"]',
    docUrl: "https://code.claude.com/docs/en/settings#permission-settings",
  }),

  "permissions.additionalDirectories": defineSetting({
    key: "permissions.additionalDirectories",
    label: "Additional Directories",
    description:
      "Claude がアクセスできる追加の作業ディレクトリ。プロジェクト外の共有ライブラリやドキュメントへのアクセスを許可できます。",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "permissions",
    scopes: ["managed", "user", "project", "local"],
    example: '["../docs/", "../shared-lib"]',
    docUrl: "https://code.claude.com/docs/en/settings#permission-settings",
  }),

  "permissions.defaultMode": defineSetting({
    key: "permissions.defaultMode",
    label: "Default Mode",
    description:
      "Claude Code 起動時のデフォルト権限モード。acceptEdits（編集を自動承認）、askEdits（編集時に確認）、readOnly（読み取り専用）、bypassPermissions（全権限バイパス）から選択。",
    valueType: {
      kind: "enum",
      options: ["acceptEdits", "askEdits", "readOnly", "bypassPermissions"],
      default: "askEdits",
    },
    category: "permissions",
    scopes: ["managed", "user", "project", "local"],
    example: '"acceptEdits"',
    docUrl: "https://code.claude.com/docs/en/settings#permission-settings",
  }),

  "permissions.disableBypassPermissionsMode": defineSetting({
    key: "permissions.disableBypassPermissionsMode",
    label: "Disable Bypass Permissions Mode",
    description:
      "bypassPermissions モードの有効化を防止します。管理者がユーザーの権限バイパスを禁止するために使用します（managed 設定専用）。",
    valueType: {
      kind: "enum",
      options: ["disable"],
    },
    category: "permissions",
    scopes: ["managed"],
    example: '"disable"',
    docUrl: "https://code.claude.com/docs/en/settings#permission-settings",
  }),
} as const;
