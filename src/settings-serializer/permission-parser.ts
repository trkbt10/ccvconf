/**
 * Permission Rule パーサー
 *
 * Claude Code の設定ファイルでは permission rule は文字列形式:
 *   "Bash(npm run lint)" → { tool: "Bash", prompt: "npm run lint" }
 *   "Read(./.env)" → { tool: "Read", path: "./.env" }
 *   "WebFetch(domain:github.com)" → { tool: "WebFetch", prompt: "domain:github.com" }
 *   "mcp__server-name" → { tool: "mcp__server-name" }
 *
 * このモジュールは文字列形式をオブジェクト形式に変換する
 */

import type { PermissionRule } from "@/settings-schema/value-type.ts";

/**
 * 文字列形式の permission rule をパース
 */
export function parsePermissionRule(rule: string): PermissionRule {
  // シンプルなツール名のみの場合（例: "mcp__server-name"）
  const match = rule.match(/^([A-Za-z_][A-Za-z0-9_]*)(?:\((.+)\))?$/);

  if (!match) {
    // パースできない場合はそのまま tool として扱う
    return { tool: rule };
  }

  const [, tool, args] = match;

  if (!tool) {
    return { tool: rule };
  }

  if (!args) {
    return { tool };
  }

  // Read/Write/Edit の場合は path として扱う
  if (tool === "Read" || tool === "Write" || tool === "Edit" || tool === "Glob" || tool === "Grep") {
    return { tool, path: args };
  }

  // それ以外は prompt として扱う
  return { tool, prompt: args };
}

/**
 * PermissionRule をシリアライズして文字列に変換
 */
export function serializePermissionRule(rule: PermissionRule): string {
  if (rule.path) {
    return `${rule.tool}(${rule.path})`;
  }
  if (rule.prompt) {
    return `${rule.tool}(${rule.prompt})`;
  }
  return rule.tool;
}

/**
 * 文字列配列を PermissionRule 配列に変換
 */
export function parsePermissionRules(rules: unknown): PermissionRule[] {
  if (!Array.isArray(rules)) {
    return [];
  }

  return rules.map((rule) => {
    if (typeof rule === "string") {
      return parsePermissionRule(rule);
    }
    if (typeof rule === "object" && rule !== null && "tool" in rule) {
      return rule as PermissionRule;
    }
    return { tool: String(rule) };
  });
}

/**
 * PermissionRule 配列を文字列配列に変換
 */
export function serializePermissionRules(rules: PermissionRule[]): string[] {
  return rules.map(serializePermissionRule);
}
