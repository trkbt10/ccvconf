/**
 * Attribution 設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const attributionSettings = {
  "attribution.commit": defineSetting({
    key: "attribution.commit",
    label: "Commit Attribution",
    description:
      "Git コミットメッセージに追加する帰属表示。Claude Code で作成されたコミットであることを示します。Git トレイラー形式もサポートしています。空文字で無効化。",
    valueType: {
      kind: "string",
      placeholder: "🤖 Generated with [Claude Code](https://claude.ai/code)",
      multiline: true,
    },
    category: "attribution",
    scopes: ["managed", "user", "project", "local"],
    example: '"🤖 Generated with Claude Code"',
    docUrl: "https://code.claude.com/docs/en/settings#attribution-settings",
  }),

  "attribution.pr": defineSetting({
    key: "attribution.pr",
    label: "PR Attribution",
    description:
      "プルリクエストの説明に追加する帰属表示。Claude Code で作成された PR であることを示します。空文字で無効化。",
    valueType: {
      kind: "string",
      placeholder: "🤖 Generated with [Claude Code](https://claude.ai/code)",
      multiline: true,
    },
    category: "attribution",
    scopes: ["managed", "user", "project", "local"],
    example: '""',
    docUrl: "https://code.claude.com/docs/en/settings#attribution-settings",
  }),
} as const;
