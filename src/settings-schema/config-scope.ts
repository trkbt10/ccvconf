/**
 * 設定ファイルのスコープ定義
 */

export type ConfigScope = "managed" | "user" | "project" | "local";

export type ConfigScopeInfo = {
  readonly scope: ConfigScope;
  readonly label: string;
  readonly description: string;
  readonly filePath: string;
  readonly priority: number;
  readonly editable: boolean;
};

export const CONFIG_SCOPES: readonly ConfigScopeInfo[] = [
  {
    scope: "managed",
    label: "Managed",
    description: "組織管理者によって設定された読み取り専用の設定",
    filePath: "/Library/Application Support/ClaudeCode/managed-settings.json",
    priority: 4,
    editable: false,
  },
  {
    scope: "local",
    label: "Local",
    description: "プロジェクトローカルの設定（.claude/settings.local.json）。Git 追跡外",
    filePath: ".claude/settings.local.json",
    priority: 3,
    editable: true,
  },
  {
    scope: "project",
    label: "Project",
    description: "プロジェクト固有の設定（.claude/settings.json）。Git 追跡対象",
    filePath: ".claude/settings.json",
    priority: 2,
    editable: true,
  },
  {
    scope: "user",
    label: "User",
    description: "ユーザー全体の設定（~/.claude/settings.json）",
    filePath: "~/.claude/settings.json",
    priority: 1,
    editable: true,
  },
] as const;

export function getScopeInfo(scope: ConfigScope): ConfigScopeInfo {
  const info = CONFIG_SCOPES.find((s) => s.scope === scope);
  if (!info) {
    throw new Error(`Unknown config scope: ${scope}`);
  }
  return info;
}

export function getEditableScopes(): ConfigScopeInfo[] {
  return CONFIG_SCOPES.filter((s) => s.editable);
}
