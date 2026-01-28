/**
 * シンタックスハイライト付きコードエディタ
 *
 * shiki を使用した bash コマンド編集用エディタ
 */

import { useRef, useCallback, useSyncExternalStore, type ReactNode } from "react";
import { createHighlighter, type Highlighter, type BundledLanguage, type BundledTheme } from "shiki";
import styles from "./CodeEditor.module.css";

type CodeEditorProps = {
  /** Current value */
  value: string;
  /** Called when value changes */
  onChange: (value: string) => void;
  /** Language for syntax highlighting */
  language: BundledLanguage;
  /** Placeholder text */
  placeholder?: string;
  /** Disable the editor */
  disabled?: boolean;
  /** Number of visible rows */
  rows?: number;
  /** Optional className */
  className?: string;
};

// Singleton highlighter store
type HighlighterStore = {
  highlighter: Highlighter | null;
  loading: boolean;
  error: Error | null;
  listeners: Set<() => void>;
};

const store: HighlighterStore = {
  highlighter: null,
  loading: false,
  error: null,
  listeners: new Set(),
};

function initHighlighter(): void {
  if (store.highlighter || store.loading) {
    return;
  }

  store.loading = true;
  notifyListeners();

  createHighlighter({
    themes: ["github-dark"],
    langs: ["bash", "shell"],
  })
    .then((h) => {
      store.highlighter = h;
      store.loading = false;
      notifyListeners();
    })
    .catch((err) => {
      store.error = err;
      store.loading = false;
      notifyListeners();
    });
}

function notifyListeners(): void {
  for (const listener of store.listeners) {
    listener();
  }
}

function subscribe(listener: () => void): () => void {
  store.listeners.add(listener);
  initHighlighter();
  return () => {
    store.listeners.delete(listener);
  };
}

function getSnapshot(): Highlighter | null {
  return store.highlighter;
}

function getServerSnapshot(): null {
  return null;
}

function useHighlighter(): Highlighter | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function CodeEditor({
  value,
  onChange,
  language,
  placeholder,
  disabled = false,
  rows = 3,
  className,
}: CodeEditorProps): ReactNode {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const highlighter = useHighlighter();

  // Synchronize scroll
  const syncScroll = useCallback((): void => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>): void => {
      onChange(e.target.value);
    },
    [onChange]
  );

  // Generate highlighted HTML
  const highlightedHtml = highlighter
    ? highlighter.codeToHtml(value || " ", {
        lang: language,
        theme: "github-dark" as BundledTheme,
      })
    : "";

  const isLoading = !highlighter;
  const containerClassName = [styles.container, className ?? ""].filter(Boolean).join(" ");

  return (
    <div className={containerClassName}>
      {/* Highlighted code layer (background) */}
      <div
        ref={highlightRef}
        className={`${styles.highlight} ${isLoading ? styles.loading : ""}`}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: highlightedHtml }}
      />

      {/* Textarea layer (foreground, transparent text) */}
      <textarea
        ref={textareaRef}
        className={styles.textarea}
        value={value}
        onChange={handleChange}
        onScroll={syncScroll}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
      />
    </div>
  );
}
