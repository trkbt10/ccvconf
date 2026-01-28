/**
 * TitleBar 用アクションボタン
 */

import { useRef } from "react";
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

      <button type="button" className={styles.actionButton} onClick={handleImportClick} title="Import JSON">
        <ImportIcon />
      </button>

      <button
        type="button"
        className={styles.actionButton}
        onClick={handleCopy}
        disabled={isEmpty}
        title="Copy to clipboard"
      >
        <CopyIcon />
      </button>

      <button
        type="button"
        className={styles.actionButton}
        onClick={handleExport}
        disabled={isEmpty}
        title="Download JSON"
      >
        <DownloadIcon />
      </button>

      <div className={styles.divider} />

      <button
        type="button"
        className={`${styles.actionButton} ${showPreview ? styles.active : ""}`}
        onClick={onTogglePreview}
        title="Toggle preview"
      >
        <PreviewIcon />
      </button>
    </div>
  );
}

function ImportIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 10V2M8 2L5 5M8 2L11 5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 11V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V11" strokeLinecap="round" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10.5 1.5H3.5C2.94772 1.5 2.5 1.94772 2.5 2.5V11.5" strokeLinecap="round" />
      <rect x="4.5" y="4.5" width="9" height="10" rx="1" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 2V10M8 10L5 7M8 10L11 7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 11V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V11" strokeLinecap="round" />
    </svg>
  );
}

function PreviewIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="12" height="12" rx="2" />
      <path d="M9 2V14" />
    </svg>
  );
}
