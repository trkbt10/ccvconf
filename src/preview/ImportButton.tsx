/**
 * インポートボタンコンポーネント
 */

import { useRef } from "react";
import { useSettingsActions } from "@/settings-state/settings-context.tsx";
import { useActiveScope } from "@/settings-state/use-settings.ts";
import { parseSettingsFile } from "@/settings-serializer/json-parser.ts";
import styles from "./ImportButton.module.css";

export function ImportButton() {
  const inputRef = useRef<HTMLInputElement>(null);
  const activeScope = useActiveScope();
  const actions = useSettingsActions();

  const handleClick = () => {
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

    // Reset input
    e.target.value = "";
  };

  return (
    <>
      <input ref={inputRef} type="file" accept=".json" className={styles.hiddenInput} onChange={handleFileChange} />
      <button type="button" className={styles.importButton} onClick={handleClick}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M8 10V2M8 2L5 5M8 2L11 5"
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
        Import
      </button>
    </>
  );
}
