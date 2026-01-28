/**
 * 設定 JSON プレビューコンポーネント
 */

import { useMemo } from "react";
import { useSettingsContext } from "@/settings-state/settings-context.tsx";
import { serializeSettingsValues } from "@/settings-serializer/json-writer.ts";
import { Heading, Text, Code, Badge } from "@/components/typography/index.ts";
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
        <Heading level={3} size="sm" weight="medium">
          JSON Preview
        </Heading>
        <Badge size="xs" weight="medium" className={styles.scope}>
          {state.activeScope}
        </Badge>
      </div>
      <div className={styles.previewWrapper}>
        {isEmpty ? (
          <Text size="sm" color="tertiary" as="p" className={styles.empty}>
            No settings configured
          </Text>
        ) : (
          <Code size="sm" variant="block" className={styles.code}>
            {jsonPreview}
          </Code>
        )}
      </div>
    </div>
  );
}
