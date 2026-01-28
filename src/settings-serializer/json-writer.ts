/**
 * JSON 設定ファイルの書き出し
 */

import type { SettingsDocument, SettingsJsonValue } from "@/settings-state/settings-document.ts";

export type JsonWriterOptions = {
  indent?: number;
  sortKeys?: boolean;
};

const DEFAULT_OPTIONS: JsonWriterOptions = {
  indent: 2,
  sortKeys: true,
};

/**
 * ドキュメントを JSON 文字列に変換
 */
export function serializeSettings(doc: SettingsDocument, options: JsonWriterOptions = {}): string {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  const values = opts.sortKeys ? sortObjectKeys(doc.values) : doc.values;
  return JSON.stringify(values, null, opts.indent);
}

/**
 * 設定値を JSON 文字列に変換
 */
export function serializeSettingsValues(
  values: Record<string, SettingsJsonValue>,
  options: JsonWriterOptions = {}
): string {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  const sortedValues = opts.sortKeys ? sortObjectKeys(values) : values;
  return JSON.stringify(sortedValues, null, opts.indent);
}

/**
 * オブジェクトのキーをアルファベット順にソート
 */
function sortObjectKeys(obj: Record<string, SettingsJsonValue>): Record<string, SettingsJsonValue> {
  const sorted: Record<string, SettingsJsonValue> = {};
  const keys = Object.keys(obj).sort();

  for (const key of keys) {
    const value = obj[key];
    if (value !== undefined) {
      sorted[key] = sortValue(value);
    }
  }

  return sorted;
}

function sortValue(value: SettingsJsonValue): SettingsJsonValue {
  if (value === null) {
    return null;
  }

  if (Array.isArray(value)) {
    return value.map(sortValue);
  }

  if (typeof value === "object") {
    return sortObjectKeys(value as Record<string, SettingsJsonValue>);
  }

  return value;
}

/**
 * ダウンロード用の Blob を作成
 */
export function createSettingsBlob(doc: SettingsDocument, options: JsonWriterOptions = {}): Blob {
  const json = serializeSettings(doc, options);
  return new Blob([json], { type: "application/json" });
}

/**
 * ブラウザでダウンロード
 */
export function downloadSettings(doc: SettingsDocument, filename: string, options: JsonWriterOptions = {}): void {
  const blob = createSettingsBlob(doc, options);
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}
