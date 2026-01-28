/**
 * 設定 JSON プレビューコンポーネント
 */

import { useMemo } from "react";
import { useSettingsContext } from "@/settings-state/settings-context.tsx";
import { serializeSettingsValues } from "@/settings-serializer/json-writer.ts";
import styles from "./ConfigPreview.module.css";

export function ConfigPreview() {
  const { state } = useSettingsContext();
  const activeDoc = state.documents[state.activeScope];

  const jsonPreview = useMemo(() => {
    return serializeSettingsValues(activeDoc.values, { indent: 2, sortKeys: true });
  }, [activeDoc.values]);

  const isEmpty = Object.keys(activeDoc.values).length === 0;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>JSON Preview</h3>
        <span className={styles.scope}>{state.activeScope}</span>
      </div>
      <div className={styles.previewWrapper}>
        {isEmpty ? (
          <p className={styles.empty}>No settings configured</p>
        ) : (
          <pre className={styles.code}>{jsonPreview}</pre>
        )}
      </div>
    </div>
  );
}
