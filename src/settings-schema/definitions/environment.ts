/**
 * 環境変数設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const environmentSettings = {
  env: defineSetting({
    key: "env",
    label: "Environment Variables",
    description: "Claude Code に渡す環境変数。キーと値のペアで指定します。",
    valueType: {
      kind: "key-value",
      keyPlaceholder: "VARIABLE_NAME",
      valuePlaceholder: "value",
    },
    category: "environment",
    scopes: ["managed", "user", "project", "local"],
    example: '{"NODE_ENV": "development"}',
  }),
} as const;
