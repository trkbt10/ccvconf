/**
 * Hooks 設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const hooksSettings = {
  hooks: defineSetting({
    key: "hooks",
    label: "Hooks",
    description:
      "ツール実行前後に実行するカスタムコマンドを定義します。PreToolUse（実行前）と PostToolUse（実行後）のタイミングで、Bash、Read、Edit などのツールにフックを設定できます。",
    valueType: {
      kind: "hooks",
    },
    category: "hooks",
    scopes: ["user", "project", "local"],
    example: '{"PreToolUse": {"Bash": "echo \'Running command...\'"}}',
    docUrl: "https://code.claude.com/docs/en/settings#hook-configuration",
  }),

  disableAllHooks: defineSetting({
    key: "disableAllHooks",
    label: "Disable All Hooks",
    description: "すべてのフックを無効化します。トラブルシューティングやフックの一時的な停止に使用します。",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "hooks",
    scopes: ["user", "project", "local"],
    example: "true",
    docUrl: "https://code.claude.com/docs/en/settings#hook-configuration",
  }),

  allowManagedHooksOnly: defineSetting({
    key: "allowManagedHooksOnly",
    label: "Allow Managed Hooks Only",
    description: "管理者が定義したフックのみを許可します。ユーザーやプロジェクトレベルのフックを無効化します。",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "hooks",
    scopes: ["managed"],
    example: "true",
    docUrl: "https://code.claude.com/docs/en/settings#hook-configuration",
  }),
} as const;
