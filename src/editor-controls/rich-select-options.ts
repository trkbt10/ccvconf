import type { RichSelectOption } from "./RichSelect";
import type { OptionGroup } from "./GroupedSelect";

/**
 * ツール選択用オプション
 * Permissions, Hooks等で使用
 */
export const TOOL_OPTIONS: readonly RichSelectOption[] = [
  { value: "Bash", label: "Bash", description: "シェルコマンドを実行" },
  { value: "Read", label: "Read", description: "ファイルの内容を読み取る" },
  { value: "Write", label: "Write", description: "ファイルを作成・上書き" },
  { value: "Edit", label: "Edit", description: "ファイルを部分編集" },
  { value: "Glob", label: "Glob", description: "パターンでファイルを検索" },
  { value: "Grep", label: "Grep", description: "ファイル内容を検索" },
  { value: "WebFetch", label: "WebFetch", description: "Webページを取得" },
  { value: "WebSearch", label: "WebSearch", description: "Web検索を実行" },
  { value: "Task", label: "Task", description: "サブタスクを管理" },
  { value: "Skill", label: "Skill", description: "スキルを実行" },
  { value: "NotebookRead", label: "NotebookRead", description: "Jupyterノートブックを読み取る" },
  { value: "NotebookEdit", label: "NotebookEdit", description: "Jupyterノートブックを編集" },
  { value: "AskUserQuestion", label: "AskUserQuestion", description: "ユーザーに質問" },
  { value: "mcp__*", label: "MCP (all)", description: "全てのMCPツール" },
] as const;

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
