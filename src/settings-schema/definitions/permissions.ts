/**
 * 権限設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const permissionsSettings = {
  "permissions.allow": defineSetting({
    key: "permissions.allow",
    label: "Allow Rules",
    description: "確認なしで常に許可するツールとパターン",
    valueType: {
      kind: "permission-rules",
    },
    category: "permissions",
    scopes: ["managed", "user", "project", "local"],
    example: '[{"tool": "Bash", "prompt": "npm run lint"}]',
  }),

  "permissions.ask": defineSetting({
    key: "permissions.ask",
    label: "Ask Rules",
    description: "実行前に確認を求めるツールとパターン",
    valueType: {
      kind: "permission-rules",
    },
    category: "permissions",
    scopes: ["managed", "user", "project", "local"],
    example: '[{"tool": "Bash", "prompt": "rm *"}]',
  }),

  "permissions.deny": defineSetting({
    key: "permissions.deny",
    label: "Deny Rules",
    description: "常に拒否するツールとパターン（allow より優先）",
    valueType: {
      kind: "permission-rules",
    },
    category: "permissions",
    scopes: ["managed", "user", "project", "local"],
    example: '[{"tool": "Bash", "prompt": "curl *"}]',
  }),

  "permissions.additionalDirectories": defineSetting({
    key: "permissions.additionalDirectories",
    label: "Additional Directories",
    description: "Claude がアクセスできる追加の作業ディレクトリ",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "permissions",
    scopes: ["managed", "user", "project", "local"],
    example: '["/shared/configs"]',
  }),

  "permissions.defaultMode": defineSetting({
    key: "permissions.defaultMode",
    label: "Default Mode",
    description: "ルールに一致しない場合のデフォルト権限モード",
    valueType: {
      kind: "enum",
      options: ["acceptEdits", "askEdits", "readOnly", "bypassPermissions"],
      default: "askEdits",
    },
    category: "permissions",
    scopes: ["managed", "user", "project", "local"],
    example: '"askEdits"',
  }),

  "permissions.disableBypassPermissionsMode": defineSetting({
    key: "permissions.disableBypassPermissionsMode",
    label: "Disable Bypass Permissions Mode",
    description: "bypassPermissions モードを無効化（managed only）",
    valueType: {
      kind: "enum",
      options: ["disable"],
    },
    category: "permissions",
    scopes: ["managed"],
    example: '"disable"',
  }),
} as const;
