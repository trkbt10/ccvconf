#!/usr/bin/env bun
/**
 * スキーマ検証スクリプト
 *
 * docs/claude-code-settings.md を元に、
 * src/settings-schema/definitions/ のスキーマが正しいか検証する
 *
 * Usage: bun scripts/validate-schema.ts
 */

import { readFileSync } from "fs";
import { resolve } from "path";

const DOCS_PATH = resolve(import.meta.dir, "../docs/claude-code-settings.md");

type ValidationResult = {
  key: string;
  status: "ok" | "missing" | "mismatch";
  message?: string;
};

/**
 * 設定キーかどうかを判定
 * - 設定キー: 小文字始まり（model, language, permissions.allow など）
 * - ツール名: 大文字始まり（Bash, Read, WebFetch など）
 */
function isSettingKey(key: string): boolean {
  // 大文字始まりはツール名なので除外
  if (/^[A-Z]/.test(key)) {
    return false;
  }
  // mcp__* はツールパターンなので除外
  if (key.startsWith("mcp__")) {
    return false;
  }
  return true;
}

/**
 * ドキュメントから設定キーを抽出
 */
function extractSettingsFromDocs(markdown: string): Map<string, { type: string; default?: string }> {
  const settings = new Map<string, { type: string; default?: string }>();

  // テーブル行からキーと型を抽出
  const tableRowRegex = /^\|\s*`([^`]+)`\s*\|\s*([^|]+)\s*\|\s*([^|]*)\s*\|/gm;
  let match: RegExpExecArray | null;

  while ((match = tableRowRegex.exec(markdown)) !== null) {
    const [, key, type, defaultValue] = match;
    // ヘッダー行を除外（完全一致で "Key" のみ除外、apiKeyHelper は通す）
    if (key && type && key !== "Key" && !key.includes("---")) {
      const trimmedKey = key.trim();
      // 設定キーのみを対象にする（ツール名は除外）
      if (isSettingKey(trimmedKey)) {
        settings.set(trimmedKey, {
          type: type.trim(),
          default: defaultValue?.trim() || undefined,
        });
      }
    }
  }

  return settings;
}

/**
 * スキーマ定義から設定キーを抽出
 */
async function extractSettingsFromSchema(): Promise<Map<string, { type: string; default?: unknown }>> {
  const { allSettings } = await import("../src/settings-schema/definitions/index.ts");

  const settings = new Map<string, { type: string; default?: unknown }>();

  for (const [key, definition] of Object.entries(allSettings)) {
    const valueType = (definition as { valueType: { kind: string; default?: unknown } }).valueType;
    settings.set(key, {
      type: valueType.kind,
      default: valueType.default,
    });
  }

  return settings;
}

/**
 * 型マッピング: ドキュメント型 → スキーマ型
 */
const TYPE_MAPPING: Record<string, string[]> = {
  string: ["string"],
  boolean: ["boolean"],
  number: ["number"],
  enum: ["enum"],
  "array<string>": ["array", "permission-rules"],
  "array\\<string\\>": ["array", "permission-rules"],
  object: ["key-value", "key-boolean", "hooks", "command-object"],
};

/**
 * 型が一致するかチェック
 */
function typeMatches(docType: string, schemaType: string): boolean {
  const normalizedDocType = docType.toLowerCase().replace(/\s+/g, "");

  for (const [docPattern, schemaTypes] of Object.entries(TYPE_MAPPING)) {
    if (normalizedDocType.includes(docPattern.toLowerCase())) {
      if (schemaTypes.includes(schemaType)) {
        return true;
      }
    }
  }

  // 直接一致もチェック
  return normalizedDocType.includes(schemaType.toLowerCase());
}

/**
 * 検証を実行
 */
async function validate(): Promise<ValidationResult[]> {
  const markdown = readFileSync(DOCS_PATH, "utf-8");
  const docSettings = extractSettingsFromDocs(markdown);
  const schemaSettings = await extractSettingsFromSchema();

  const results: ValidationResult[] = [];

  // ドキュメントにある設定がスキーマに存在するか
  for (const [key, docDef] of docSettings) {
    const schemaDef = schemaSettings.get(key);

    if (!schemaDef) {
      results.push({
        key,
        status: "missing",
        message: `ドキュメントに存在するがスキーマに未定義: ${docDef.type}`,
      });
      continue;
    }

    if (!typeMatches(docDef.type, schemaDef.type)) {
      results.push({
        key,
        status: "mismatch",
        message: `型が不一致: doc=${docDef.type}, schema=${schemaDef.type}`,
      });
      continue;
    }

    results.push({
      key,
      status: "ok",
    });
  }

  // スキーマにあるがドキュメントにない設定を警告
  for (const key of schemaSettings.keys()) {
    if (!docSettings.has(key)) {
      results.push({
        key,
        status: "missing",
        message: "スキーマに存在するがドキュメントに未記載",
      });
    }
  }

  return results;
}

/**
 * メイン
 */
async function main(): Promise<void> {
  console.log("🔍 スキーマ検証を開始...\n");
  console.log(`📄 ドキュメント: ${DOCS_PATH}\n`);

  const results = await validate();

  const ok = results.filter((r) => r.status === "ok");
  const missing = results.filter((r) => r.status === "missing");
  const mismatch = results.filter((r) => r.status === "mismatch");

  console.log("=".repeat(60));
  console.log("検証結果");
  console.log("=".repeat(60));

  if (ok.length > 0) {
    console.log(`\n✅ OK: ${ok.length} 件`);
  }

  if (missing.length > 0) {
    console.log(`\n⚠️  未定義/未記載: ${missing.length} 件`);
    for (const r of missing) {
      console.log(`   - ${r.key}: ${r.message}`);
    }
  }

  if (mismatch.length > 0) {
    console.log(`\n❌ 型不一致: ${mismatch.length} 件`);
    for (const r of mismatch) {
      console.log(`   - ${r.key}: ${r.message}`);
    }
  }

  console.log("\n" + "=".repeat(60));
  console.log(`合計: ${results.length} 件 (OK: ${ok.length}, 警告: ${missing.length}, エラー: ${mismatch.length})`);

  if (mismatch.length > 0) {
    process.exit(1);
  }
}

main().catch(console.error);
