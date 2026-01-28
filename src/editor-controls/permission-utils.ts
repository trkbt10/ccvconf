/**
 * Permissions フラット化/復元ユーティリティ
 *
 * allow/ask/deny の3配列を単一のフラット配列に変換し、
 * 編集後に元の構造へ復元する
 */

import type { PermissionRule } from "@/settings-schema/value-type.ts";

/**
 * Permission タイプ
 */
export type PermissionType = "allow" | "ask" | "deny";

/**
 * 編集用のフラット化されたルール
 */
export type FlatPermissionRule = {
  readonly id: string;
  readonly permission: PermissionType;
  readonly tool: string;
  readonly prompt?: string;
  readonly path?: string;
};

/**
 * 3配列をフラット配列に変換
 * 評価順序（Deny → Ask → Allow）に従って並び替え
 */
export function flattenPermissions(
  allow: readonly PermissionRule[],
  ask: readonly PermissionRule[],
  deny: readonly PermissionRule[]
): FlatPermissionRule[] {
  const result: FlatPermissionRule[] = [];

  // Deny が最優先なので先に追加
  deny.forEach((rule, index) => {
    result.push({
      id: `deny-${index}`,
      permission: "deny",
      tool: rule.tool,
      prompt: rule.prompt,
      path: rule.path,
    });
  });

  // Ask が次に優先
  ask.forEach((rule, index) => {
    result.push({
      id: `ask-${index}`,
      permission: "ask",
      tool: rule.tool,
      prompt: rule.prompt,
      path: rule.path,
    });
  });

  // Allow が最後
  allow.forEach((rule, index) => {
    result.push({
      id: `allow-${index}`,
      permission: "allow",
      tool: rule.tool,
      prompt: rule.prompt,
      path: rule.path,
    });
  });

  return result;
}

/**
 * フラット配列から PermissionRule を生成
 */
function toPermissionRule(flat: FlatPermissionRule): PermissionRule {
  const rule: PermissionRule = { tool: flat.tool };

  if (flat.prompt) {
    return { ...rule, prompt: flat.prompt };
  }
  if (flat.path) {
    return { ...rule, path: flat.path };
  }

  return rule;
}

/**
 * フラット配列を3配列に分解
 */
export function unflattenPermissions(rules: readonly FlatPermissionRule[]): {
  allow: PermissionRule[];
  ask: PermissionRule[];
  deny: PermissionRule[];
} {
  const allow: PermissionRule[] = [];
  const ask: PermissionRule[] = [];
  const deny: PermissionRule[] = [];

  for (const rule of rules) {
    const permissionRule = toPermissionRule(rule);

    switch (rule.permission) {
      case "allow":
        allow.push(permissionRule);
        break;
      case "ask":
        ask.push(permissionRule);
        break;
      case "deny":
        deny.push(permissionRule);
        break;
    }
  }

  return { allow, ask, deny };
}

/**
 * 新しいルールIDを生成
 */
export function generateRuleId(permission: PermissionType, existingRules: readonly FlatPermissionRule[]): string {
  const sameTypeCount = existingRules.filter((r) => r.permission === permission).length;
  return `${permission}-${sameTypeCount}`;
}

/**
 * ルールを更新（immutable）
 */
export function updateRule(
  rules: readonly FlatPermissionRule[],
  id: string,
  updates: Partial<Omit<FlatPermissionRule, "id">>
): FlatPermissionRule[] {
  return rules.map((rule) => {
    if (rule.id !== id) {
      return rule;
    }

    // permission が変わった場合は新しい id を生成
    if (updates.permission && updates.permission !== rule.permission) {
      const newPermission = updates.permission;
      const otherRules = rules.filter((r) => r.id !== id);
      const newId = generateRuleId(newPermission, otherRules);
      return { ...rule, ...updates, id: newId };
    }

    return { ...rule, ...updates };
  });
}

/**
 * ルールを削除（immutable）
 */
export function removeRule(rules: readonly FlatPermissionRule[], id: string): FlatPermissionRule[] {
  return rules.filter((rule) => rule.id !== id);
}

/**
 * 新しいルールを追加
 */
export function addRule(
  rules: readonly FlatPermissionRule[],
  tool: string,
  permission: PermissionType = "ask"
): FlatPermissionRule[] {
  const id = generateRuleId(permission, rules);
  const newRule: FlatPermissionRule = {
    id,
    permission,
    tool,
  };
  return [...rules, newRule];
}
