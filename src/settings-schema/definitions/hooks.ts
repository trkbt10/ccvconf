/**
 * Hooks 設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const hooksSettings = {
  hooks: defineSetting({
    key: "hooks",
    label: "Hooks",
    description:
      "ツール実行前後に実行するコマンドを定義します。matcher でツールを指定し、pre/post フックを設定します。",
    valueType: {
      kind: "hooks",
    },
    category: "hooks",
    scopes: ["user", "project", "local"],
    example: '[{"matcher": {"tool": "Bash"}, "hooks": {"pre": ["echo pre"], "post": ["echo post"]}}]',
  }),

  disableAllHooks: defineSetting({
    key: "disableAllHooks",
    label: "Disable All Hooks",
    description: "すべてのフックを無効化します",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "hooks",
    scopes: ["user", "project", "local"],
    example: "false",
  }),
} as const;
