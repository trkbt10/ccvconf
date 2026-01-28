#!/usr/bin/env bun
/**
 * Claude Code ドキュメント取得・更新スクリプト
 *
 * ドキュメントを取得し docs/ に markdown として保存する
 * Claude エージェントの WebFetch と連携して使用
 *
 * Usage:
 *   bun scripts/fetch-docs.ts          # URLリスト表示
 *   bun scripts/fetch-docs.ts --update # 更新チェック
 */

import { writeFileSync, readFileSync, existsSync } from "fs";
import { resolve } from "path";

const DOCS_DIR = resolve(import.meta.dir, "../docs");
const SETTINGS_DOC_PATH = resolve(DOCS_DIR, "claude-code-settings.md");
const SOURCE_URL = "https://docs.anthropic.com/en/docs/claude-code/settings";

/**
 * ドキュメントソース一覧
 */
const DOC_SOURCES = [
  {
    name: "settings",
    url: "https://code.claude.com/docs/en/settings",
    path: SETTINGS_DOC_PATH,
  },
  {
    name: "terminal-config",
    url: "https://code.claude.com/docs/en/terminal-config",
  },
  {
    name: "memory",
    url: "https://code.claude.com/docs/en/memory",
  },
  {
    name: "statusline",
    url: "https://code.claude.com/docs/en/statusline",
  },
  {
    name: "hooks",
    url: "https://code.claude.com/docs/en/hooks",
  },
] as const;

type UpdateResult = {
  status: "updated" | "no_change" | "created";
  path: string;
  previousDate?: string;
  newDate: string;
};

/**
 * ドキュメントヘッダーを生成
 */
function generateHeader(): string {
  const date = new Date().toISOString().split("T")[0];
  return `# Claude Code Settings Reference

> Source: ${SOURCE_URL}
> Last updated: ${date}
`;
}

/**
 * 既存ドキュメントの更新日を取得
 */
function getExistingDate(path: string): string | undefined {
  if (!existsSync(path)) {
    return undefined;
  }

  const content = readFileSync(path, "utf-8");
  const match = /Last updated: (\d{4}-\d{2}-\d{2})/.exec(content);
  return match?.[1];
}

/**
 * ドキュメントを更新
 * content は Claude の WebFetch で取得したマークダウン形式のコンテンツ
 */
export function updateSettingsDoc(content: string): UpdateResult {
  const previousDate = getExistingDate(SETTINGS_DOC_PATH);
  const newDate = new Date().toISOString().split("T")[0];

  const header = generateHeader();
  const fullContent = `${header}
${content}`;

  const status = previousDate === undefined ? "created" : previousDate === newDate ? "no_change" : "updated";

  writeFileSync(SETTINGS_DOC_PATH, fullContent, "utf-8");

  return {
    status,
    path: SETTINGS_DOC_PATH,
    previousDate,
    newDate,
  };
}

/**
 * 全ドキュメントの状態を表示
 */
function showStatus(): void {
  console.log("📄 Claude Code Documentation Status\n");
  console.log("Documents:");

  for (const doc of DOC_SOURCES) {
    const path = "path" in doc ? doc.path : undefined;
    const date = path ? getExistingDate(path) : undefined;
    const status = date ? `✅ ${date}` : "❌ Not saved";
    console.log(`  ${doc.name}: ${status}`);
    console.log(`    URL: ${doc.url}`);
  }

  console.log("\nTo update, use Claude with /validate-schema skill");
  console.log("or fetch manually via WebFetch tool.");
}

/**
 * メイン
 */
function main(): void {
  const args = process.argv.slice(2);

  if (args.includes("--help") || args.includes("-h")) {
    console.log("Usage: bun scripts/fetch-docs.ts [--update]");
    console.log("");
    console.log("Options:");
    console.log("  --update  Check and show update status");
    console.log("  --help    Show this help");
    return;
  }

  showStatus();
}

main();
