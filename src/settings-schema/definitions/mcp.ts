/**
 * MCP Server 設定の定義
 */

import { defineSetting } from "../setting-definition.ts";

export const mcpSettings = {
  enableAllProjectMcpServers: defineSetting({
    key: "enableAllProjectMcpServers",
    label: "Enable All Project MCP Servers",
    description: "プロジェクトの .mcp.json サーバーをすべて自動承認",
    valueType: {
      kind: "boolean",
      default: false,
    },
    category: "mcp",
    scopes: ["managed", "user", "project", "local"],
    example: "true",
  }),

  enabledMcpjsonServers: defineSetting({
    key: "enabledMcpjsonServers",
    label: "Enabled MCP Servers",
    description: ".mcp.json から許可する MCP サーバーの一覧",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "mcp",
    scopes: ["managed", "user", "project", "local"],
    example: '["filesystem", "github"]',
  }),

  disabledMcpjsonServers: defineSetting({
    key: "disabledMcpjsonServers",
    label: "Disabled MCP Servers",
    description: ".mcp.json から拒否する MCP サーバーの一覧",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "mcp",
    scopes: ["managed", "user", "project", "local"],
    example: '["dangerous-server"]',
  }),

  allowedMcpServers: defineSetting({
    key: "allowedMcpServers",
    label: "Allowed MCP Servers (Managed)",
    description: "設定可能な MCP サーバーの許可リスト（managed only）",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "mcp",
    scopes: ["managed"],
    example: '["approved-server"]',
  }),

  deniedMcpServers: defineSetting({
    key: "deniedMcpServers",
    label: "Denied MCP Servers (Managed)",
    description: "ブロックする MCP サーバーの拒否リスト（managed only）",
    valueType: {
      kind: "array",
      itemType: { kind: "string" },
    },
    category: "mcp",
    scopes: ["managed"],
    example: '["blocked-server"]',
  }),
} as const;
