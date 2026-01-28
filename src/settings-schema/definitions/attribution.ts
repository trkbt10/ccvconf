/**
 * Attribution 設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const attributionSettings = {
  "attribution.commit": defineSetting({
    key: "attribution.commit",
    label: "Commit Attribution",
    description: "Git コミットの帰属表示（トレイラーをサポート）",
    valueType: {
      kind: "string",
      placeholder: "🤖 Generated with [Claude Code](https://claude.ai/code)",
      multiline: true,
    },
    category: "attribution",
    scopes: ["managed", "user", "project", "local"],
    example: '"🤖 Generated with [Claude Code](https://claude.ai/code)"',
  }),

  "attribution.pr": defineSetting({
    key: "attribution.pr",
    label: "PR Attribution",
    description: "プルリクエストの帰属表示",
    valueType: {
      kind: "string",
      placeholder: "🤖 Generated with [Claude Code](https://claude.ai/code)",
      multiline: true,
    },
    category: "attribution",
    scopes: ["managed", "user", "project", "local"],
    example: '"🤖 Generated with [Claude Code](https://claude.ai/code)"',
  }),
} as const;
