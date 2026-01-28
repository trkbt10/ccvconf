/**
 * 汎用テーブルエディタ
 *
 * - ヘッダー行 + データ行のグリッドレイアウト
 * - 各行は常に編集可能（表示と入力の形状が一致）
 * - 空の状態表示
 */

import type { ReactNode } from "react";
import styles from "./TableEditor.module.css";

export type TableColumn<T> = {
  /** カラムヘッダーのラベル */
  header: string;
  /** カラムの幅（CSS grid値: "1fr", "100px" など） */
  width: string;
  /** セル内容をレンダリング */
  render: (item: T, onChange: (newItem: T) => void, disabled: boolean) => ReactNode;
};

type TableEditorProps<T> = {
  /** データ配列 */
  items: T[];
  /** カラム定義 */
  columns: TableColumn<T>[];
  /** アイテム更新時のコールバック */
  onUpdate: (index: number, newItem: T) => void;
  /** アイテム削除時のコールバック */
  onRemove: (index: number) => void;
  /** アイテム追加時のコールバック */
  onAdd: () => void;
  /** 追加ボタンのラベル */
  addLabel?: string;
  /** 空の時のメッセージ */
  emptyMessage?: string;
  /** 無効化 */
  disabled?: boolean;
  /** 行の左ボーダー色を決定する関数（オプション） */
  getRowAccent?: (item: T) => "deny" | "ask" | "allow" | undefined;
  /** 一意なキーを取得する関数 */
  getKey?: (item: T, index: number) => string;
};

export function TableEditor<T>({
  items,
  columns,
  onUpdate,
  onRemove,
  onAdd,
  addLabel = "+ Add",
  emptyMessage = "No items. Click to add one.",
  disabled = false,
  getRowAccent,
  getKey = (_, index) => String(index),
}: TableEditorProps<T>) {
  // Grid template columns: カラム幅 + 削除ボタン用32px
  const gridTemplateColumns = [...columns.map((c) => c.width), "32px"].join(" ");

  return (
    <div className={styles.container}>
      {/* ヘッダー */}
      <div className={styles.header} style={{ gridTemplateColumns }}>
        {columns.map((col, i) => (
          <span key={i} className={styles.headerCell}>
            {col.header}
          </span>
        ))}
        <span className={styles.headerActions} />
      </div>

      {/* データ行 */}
      {items.length > 0 && (
        <div className={styles.body}>
          {items.map((item, index) => {
            const accent = getRowAccent?.(item);
            const rowClassName = [styles.row, accent ? styles[accent] : ""].filter(Boolean).join(" ");

            return (
              <div key={getKey(item, index)} className={rowClassName} style={{ gridTemplateColumns }}>
                {columns.map((col, colIndex) => (
                  <div key={colIndex} className={styles.cell}>
                    {col.render(item, (newItem) => onUpdate(index, newItem), disabled)}
                  </div>
                ))}
                <div className={styles.cellActions}>
                  <button
                    type="button"
                    className={styles.removeButton}
                    onClick={() => onRemove(index)}
                    disabled={disabled}
                    aria-label="Remove"
                  >
                    <RemoveIcon />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 空の状態 */}
      {items.length === 0 && (
        <div className={styles.emptyRow}>
          <span className={styles.emptyMessage}>{emptyMessage}</span>
        </div>
      )}

      {/* 追加ボタン */}
      <button type="button" className={styles.addButton} onClick={onAdd} disabled={disabled}>
        {addLabel}
      </button>
    </div>
  );
}

function RemoveIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3.5 3.5L10.5 10.5M3.5 10.5L10.5 3.5" strokeLinecap="round" />
    </svg>
  );
}
