/**
 * インポートボタンコンポーネント
 */

import { useRef } from "react";
import { Upload } from "lucide-react";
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
        <Upload size={16} />
        Import
      </button>
    </>
  );
}
