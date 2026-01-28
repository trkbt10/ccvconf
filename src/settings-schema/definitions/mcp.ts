/**
 * MCP Server 設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const mcpSettings = {
  enableAllProjectMcpServers: defineSetting({
    key: "enableAllProjectMcpServers",
    label: "Enable All Project MCP Servers",
    description:
      "プロジェクトの .mcp.json で定義されたすべての MCP サーバーを自動承認します。個別に承認する手間を省けますが、信頼できるプロジェクトでのみ使用してください。",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "mcp",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  enabledMcpjsonServers: defineSetting({
    key: "enabledMcpjsonServers",
    label: "Enabled MCP Servers",
    description:
      ".mcp.json から許可する特定の MCP サーバー名のリスト。enableAllProjectMcpServers を使わずに、個別にサーバーを承認できます。",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "mcp",
    scopes: ["managed", "user", "project", "local"],
    example: '["memory", "github"]',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  disabledMcpjsonServers: defineSetting({
    key: "disabledMcpjsonServers",
    label: "Disabled MCP Servers",
    description:
      ".mcp.json から拒否する特定の MCP サーバー名のリスト。enableAllProjectMcpServers が有効でも、このリストのサーバーは読み込まれません。",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "mcp",
    scopes: ["managed", "user", "project", "local"],
    example: '["filesystem"]',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  allowedMcpServers: defineSetting({
    key: "allowedMcpServers",
    label: "Allowed MCP Servers (Managed)",
    description:
      "ユーザーが設定可能な MCP サーバーの許可リスト。管理者が組織内で承認済みのサーバーのみを許可するために使用します（managed 設定専用）。",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "mcp",
    scopes: ["managed"],
    example: '[{"serverName": "github"}]',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),

  deniedMcpServers: defineSetting({
    key: "deniedMcpServers",
    label: "Denied MCP Servers (Managed)",
    description:
      "ブロックする MCP サーバーの拒否リスト。管理者が組織内で禁止するサーバーを指定します。許可リストより優先されます（managed 設定専用）。",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "mcp",
    scopes: ["managed"],
    example: '[{"serverName": "filesystem"}]',
    docUrl: "https://code.claude.com/docs/en/settings#available-settings",
  }),
} as const;
