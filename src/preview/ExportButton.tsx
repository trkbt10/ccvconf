/**
 * エクスポートボタンコンポーネント
 */

import { useSettingsContext } from "@/settings-state/settings-context.tsx";
import { downloadSettings } from "@/settings-serializer/json-writer.ts";
import { getScopeInfo } from "@/settings-schema/config-scope.ts";
import styles from "./ExportButton.module.css";

export function ExportButton() {
  const { state } = useSettingsContext();
  const activeDoc = state.documents[state.activeScope];
  const scopeInfo = getScopeInfo(state.activeScope);

  const handleExport = () => {
    const filename = scopeInfo.filePath.split("/").pop() ?? "settings.json";
    downloadSettings(activeDoc, filename);
  };

  const handleCopy = async () => {
    const json = JSON.stringify(activeDoc.values, null, 2);
    await navigator.clipboard.writeText(json);
  };

  const isEmpty = Object.keys(activeDoc.values).length === 0;

  return (
    <div className={styles.container}>
      <button type="button" className={styles.copyButton} onClick={handleCopy} disabled={isEmpty}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10.5 1.5H3.5C2.94772 1.5 2.5 1.94772 2.5 2.5V11.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect x="4.5" y="4.5" width="9" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        Copy
      </button>
      <button type="button" className={styles.exportButton} onClick={handleExport} disabled={isEmpty}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M8 2V10M8 10L5 7M8 10L11 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 11V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        Download
      </button>
    </div>
  );
}
