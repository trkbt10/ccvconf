import type { RichSelectOption } from "./RichSelect";
import type { OptionGroup } from "./GroupedSelect";

/**
 * ツールの引数タイプ
 * - none: 引数を取らない（NotebookRead, NotebookEdit等）
 * - prompt: コマンドパターンやドメイン指定（Bash, WebFetch, Skill等）
 * - path: ファイルパスやglobパターン（Read, Write, Edit, Glob, Grep）
 * - optional-prompt: 引数なしでも使用可能だがpromptも指定可能（WebFetch）
 */
export type ToolArgumentType = "none" | "prompt" | "path" | "optional-prompt";

/**
 * 拡張されたツールオプション
 */
export type ToolOption = RichSelectOption & {
  readonly argType: ToolArgumentType;
  readonly placeholder?: string;
};

/**
 * ツール選択用オプション（引数タイプ付き）
 * Permissions, Hooks等で使用
 *
 * ドキュメント: https://docs.anthropic.com/en/docs/claude-code/settings
 */
export const TOOL_OPTIONS_WITH_ARG_TYPE: readonly ToolOption[] = [
  // prompt タイプ: コマンドパターンを指定
  {
    value: "Bash",
    label: "Bash",
    description: "シェルコマンドを実行",
    argType: "prompt",
    placeholder: "npm run *, git commit *",
  },

  // path タイプ: ファイルパス/globパターンを指定
  {
    value: "Read",
    label: "Read",
    description: "ファイルの内容を読み取る",
    argType: "path",
    placeholder: "./.env, ./secrets/**",
  },
  {
    value: "Write",
    label: "Write",
    description: "ファイルを作成・上書き",
    argType: "path",
    placeholder: "./.env, ./secrets/**",
  },
  {
    value: "Edit",
    label: "Edit",
    description: "ファイルを部分編集",
    argType: "path",
    placeholder: "./src/**",
  },
  {
    value: "Glob",
    label: "Glob",
    description: "パターンでファイルを検索",
    argType: "path",
    placeholder: "**/*.ts",
  },
  {
    value: "Grep",
    label: "Grep",
    description: "ファイル内容を検索",
    argType: "path",
    placeholder: "./src/**",
  },

  // optional-prompt タイプ: 引数なしでも使用可能、domain:指定も可能
  {
    value: "WebFetch",
    label: "WebFetch",
    description: "Webページを取得",
    argType: "optional-prompt",
    placeholder: "domain:github.com",
  },

  // none タイプ: 引数を取らない
  { value: "WebSearch", label: "WebSearch", description: "Web検索を実行", argType: "none" },
  { value: "NotebookRead", label: "NotebookRead", description: "Jupyterノートブックを読み取る", argType: "none" },
  { value: "NotebookEdit", label: "NotebookEdit", description: "Jupyterノートブックを編集", argType: "none" },
  { value: "AskUserQuestion", label: "AskUserQuestion", description: "ユーザーに質問", argType: "none" },

  // prompt タイプ: 名前やパターンを指定
  { value: "Task", label: "Task", description: "サブタスクを管理", argType: "prompt", placeholder: "*" },
  { value: "Skill", label: "Skill", description: "スキルを実行", argType: "prompt", placeholder: "ts-refine" },

  // MCP は特殊: mcp__server-name 形式
  { value: "mcp__*", label: "MCP (all)", description: "全てのMCPツール", argType: "none" },
] as const;

/**
 * 後方互換性のためのTOOL_OPTIONS（RichSelectOption[]として）
 */
export const TOOL_OPTIONS: readonly RichSelectOption[] = TOOL_OPTIONS_WITH_ARG_TYPE.map(
  ({ value, label, description, disabled }) => ({
    value,
    label,
    description,
    disabled,
  })
);

/**
 * ツール名から引数タイプを取得
 */
export function getToolArgumentType(toolName: string): ToolArgumentType {
  const option = TOOL_OPTIONS_WITH_ARG_TYPE.find((opt) => opt.value === toolName);
  if (option) {
    return option.argType;
  }

  // MCP ツール (mcp__xxx) は引数なし
  if (toolName.startsWith("mcp__")) {
    return "none";
  }

  // 不明なツールはpromptを許可（柔軟性のため）
  return "prompt";
}

/**
 * ツール名からプレースホルダーを取得
 */
export function getToolPlaceholder(toolName: string): string | undefined {
  const option = TOOL_OPTIONS_WITH_ARG_TYPE.find((opt) => opt.value === toolName);
  return option?.placeholder;
}

/**
 * フックイベント選択用オプション
 */
export const HOOK_EVENT_OPTIONS: readonly RichSelectOption[] = [
  {
    value: "PreToolUse",
    label: "PreToolUse",
    description: "ツール実行前に発火",
  },
  {
    value: "PostToolUse",
    label: "PostToolUse",
    description: "ツール実行後に発火",
  },
  {
    value: "Stop",
    label: "Stop",
    description: "エージェント停止時に発火",
  },
  {
    value: "Notification",
    label: "Notification",
    description: "通知発生時に発火",
  },
  {
    value: "SubagentStop",
    label: "SubagentStop",
    description: "サブエージェント停止時に発火",
  },
] as const;

/**
 * マッチャータイプ選択用オプション
 */
export const MATCHER_TYPE_OPTIONS: readonly RichSelectOption[] = [
  {
    value: "tool",
    label: "Tool",
    description: "特定のツールにマッチ",
  },
  {
    value: "event",
    label: "Event",
    description: "特定のイベントにマッチ",
  },
] as const;

/**
 * マッチャー選択用のグループ化されたオプション（単一セレクト用）
 * Tool と Event を optgroup 形式で階層化
 */
export const MATCHER_GROUPED_OPTIONS: readonly OptionGroup<string>[] = [
  {
    label: "Tools",
    options: [
      { value: "tool:Bash", label: "Bash", description: "シェルコマンドを実行" },
      { value: "tool:Read", label: "Read", description: "ファイルの内容を読み取る" },
      { value: "tool:Write", label: "Write", description: "ファイルを作成・上書き" },
      { value: "tool:Edit", label: "Edit", description: "ファイルを部分編集" },
      { value: "tool:Glob", label: "Glob", description: "パターンでファイルを検索" },
      { value: "tool:Grep", label: "Grep", description: "ファイル内容を検索" },
      { value: "tool:WebFetch", label: "WebFetch", description: "Webページを取得" },
      { value: "tool:WebSearch", label: "WebSearch", description: "Web検索を実行" },
      { value: "tool:Task", label: "Task", description: "サブタスクを管理" },
    ],
  },
  {
    label: "Events",
    options: [
      { value: "event:PreToolUse", label: "PreToolUse", description: "ツール実行前に発火" },
      { value: "event:PostToolUse", label: "PostToolUse", description: "ツール実行後に発火" },
      { value: "event:Stop", label: "Stop", description: "エージェント停止時に発火" },
      { value: "event:Notification", label: "Notification", description: "通知発生時に発火" },
      { value: "event:SubagentStop", label: "SubagentStop", description: "サブエージェント停止時に発火" },
    ],
  },
];
