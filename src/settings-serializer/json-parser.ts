/**
 * JSON 設定ファイルのパーサー
 */

import type { SettingsJsonValue } from "@/settings-state/settings-document.ts";

export type ParseResult =
  | { success: true; data: Record<string, SettingsJsonValue> }
  | { success: false; error: string };

/**
 * JSON 文字列をパース
 */
export function parseSettingsJson(json: string): ParseResult {
  if (json.trim() === "") {
    return { success: true, data: {} };
  }

  try {
    const parsed = JSON.parse(json) as unknown;

    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return { success: false, error: "Settings must be a JSON object" };
    }

    return { success: true, data: parsed as Record<string, SettingsJsonValue> };
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown parse error";
    return { success: false, error: `JSON parse error: ${message}` };
  }
}

/**
 * ファイルからパース（ブラウザ用）
 */
export function parseSettingsFile(file: File): Promise<ParseResult> {
  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        resolve({ success: false, error: "Failed to read file" });
        return;
      }
      resolve(parseSettingsJson(reader.result));
    };

    reader.onerror = () => {
      resolve({ success: false, error: "Failed to read file" });
    };

    reader.readAsText(file);
  });
}
