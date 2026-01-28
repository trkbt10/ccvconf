/**
 * エクスポートボタンコンポーネント
 */

import { Copy, Download } from "lucide-react";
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
        <Copy size={16} />
        Copy
      </button>
      <button type="button" className={styles.exportButton} onClick={handleExport} disabled={isEmpty}>
        <Download size={16} />
        Download
      </button>
    </div>
  );
}
