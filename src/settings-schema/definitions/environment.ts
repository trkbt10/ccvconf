/**
 * 環境変数設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const environmentSettings = {
  env: defineSetting({
    key: "env",
    label: "Environment Variables",
    description:
      "すべてのセッションに適用される環境変数。キーと値のペアで指定します。Bash コマンドやサブプロセスで利用可能です。",
    valueType: {
      kind: "key-value",
      keyPlaceholder: "VARIABLE_NAME",
      valuePlaceholder: "value",
    },
    category: "environment",
    scopes: ["managed", "user", "project", "local"],
    example: '{"NODE_ENV": "development", "DEBUG": "1"}',
    docUrl: "https://code.claude.com/docs/en/settings#environment-variables",
  }),
} as const;
