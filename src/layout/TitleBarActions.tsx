/**
 * TitleBar 用アクションボタン
 */

import { useRef } from "react";
import { Upload, Download, Copy, PanelRight } from "lucide-react";
import { useSettingsContext, useSettingsActions } from "@/settings-state/settings-context.tsx";
import { useActiveScope } from "@/settings-state/use-settings.ts";
import { downloadSettings } from "@/settings-serializer/json-writer.ts";
import { parseSettingsFile } from "@/settings-serializer/json-parser.ts";
import { getScopeInfo } from "@/settings-schema/config-scope.ts";
import styles from "./TitleBarActions.module.css";

type TitleBarActionsProps = {
  showPreview: boolean;
  onTogglePreview: () => void;
};

export function TitleBarActions({ showPreview, onTogglePreview }: TitleBarActionsProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { state } = useSettingsContext();
  const activeScope = useActiveScope();
  const actions = useSettingsActions();
  const activeDoc = state.documents[state.activeScope];
  const scopeInfo = getScopeInfo(state.activeScope);

  const isEmpty = Object.keys(activeDoc.values).length === 0;

  const handleImportClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    const result = await parseSettingsFile(file);
    if (result.success) {
      actions.loadDocument(activeScope, result.data);
    } else {
      actions.setError(result.error);
    }

    e.target.value = "";
  };

  const handleExport = () => {
    const filename = scopeInfo.filePath.split("/").pop() ?? "settings.json";
    downloadSettings(activeDoc, filename);
  };

  const handleCopy = async () => {
    const json = JSON.stringify(activeDoc.values, null, 2);
    await navigator.clipboard.writeText(json);
  };

  return (
    <div className={styles.actions}>
      <input ref={inputRef} type="file" accept=".json" className={styles.hiddenInput} onChange={handleFileChange} />

      <button type="button" className={styles.textButton} onClick={handleImportClick}>
        <Upload size={16} />
        <span>Import</span>
      </button>

      <button type="button" className={styles.textButton} onClick={handleExport} disabled={isEmpty}>
        <Download size={16} />
        <span>Export</span>
      </button>

      <div className={styles.divider} />

      <button type="button" className={styles.actionButton} onClick={handleCopy} disabled={isEmpty} title="Copy">
        <Copy size={16} />
      </button>

      <button
        type="button"
        className={`${styles.actionButton} ${showPreview ? styles.active : ""}`}
        onClick={onTogglePreview}
        title="Preview"
      >
        <PanelRight size={16} />
      </button>
    </div>
  );
}
