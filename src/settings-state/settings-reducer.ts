/**
 * 設定状態の Reducer
 */

import type { ConfigScope } from "@/settings-schema/config-scope.ts";
import {
  type SettingsDocument,
  type SettingsJsonValue,
  createEmptyDocument,
  createDocument,
  setNestedValue,
  removeDocumentValue,
  markDocumentClean,
} from "./settings-document.ts";

/**
 * 設定状態
 */
export type SettingsState = {
  readonly documents: Readonly<Record<ConfigScope, SettingsDocument>>;
  readonly activeScope: ConfigScope;
  readonly isLoading: boolean;
  readonly error: string | null;
};

/**
 * 設定アクション
 */
export type SettingsAction =
  | { type: "SET_ACTIVE_SCOPE"; scope: ConfigScope }
  | { type: "LOAD_DOCUMENT"; scope: ConfigScope; values: Record<string, SettingsJsonValue> }
  | { type: "SET_VALUE"; scope: ConfigScope; key: string; value: SettingsJsonValue }
  | { type: "REMOVE_VALUE"; scope: ConfigScope; key: string }
  | { type: "MARK_CLEAN"; scope: ConfigScope }
  | { type: "SET_LOADING"; isLoading: boolean }
  | { type: "SET_ERROR"; error: string | null }
  | { type: "RESET" };

/**
 * 初期状態を作成
 */
export function createInitialState(): SettingsState {
  return {
    documents: {
      managed: createEmptyDocument("managed"),
      user: createEmptyDocument("user"),
      project: createEmptyDocument("project"),
      local: createEmptyDocument("local"),
    },
    activeScope: "user",
    isLoading: false,
    error: null,
  };
}

/**
 * Reducer
 */
export function settingsReducer(state: SettingsState, action: SettingsAction): SettingsState {
  switch (action.type) {
    case "SET_ACTIVE_SCOPE":
      return {
        ...state,
        activeScope: action.scope,
      };

    case "LOAD_DOCUMENT":
      return {
        ...state,
        documents: {
          ...state.documents,
          [action.scope]: createDocument(action.scope, action.values),
        },
      };

    case "SET_VALUE": {
      const doc = state.documents[action.scope];
      return {
        ...state,
        documents: {
          ...state.documents,
          [action.scope]: setNestedValue(doc, action.key, action.value),
        },
      };
    }

    case "REMOVE_VALUE": {
      const doc = state.documents[action.scope];
      return {
        ...state,
        documents: {
          ...state.documents,
          [action.scope]: removeDocumentValue(doc, action.key),
        },
      };
    }

    case "MARK_CLEAN": {
      const doc = state.documents[action.scope];
      return {
        ...state,
        documents: {
          ...state.documents,
          [action.scope]: markDocumentClean(doc),
        },
      };
    }

    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.isLoading,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.error,
      };

    case "RESET":
      return createInitialState();

    default:
      return state;
  }
}
