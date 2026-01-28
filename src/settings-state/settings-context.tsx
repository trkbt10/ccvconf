/**
 * 設定の React Context
 */

import { createContext, useReducer, useContext, useMemo, type ReactNode } from "react";
import type { ConfigScope } from "@/settings-schema/config-scope.ts";
import type { SettingsJsonValue } from "./settings-document.ts";
import { type SettingsState, type SettingsAction, settingsReducer, createInitialState } from "./settings-reducer.ts";

type SettingsContextValue = {
  state: SettingsState;
  dispatch: React.Dispatch<SettingsAction>;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

type SettingsProviderProps = {
  children: ReactNode;
  initialState?: SettingsState;
};

export function SettingsProvider({ children, initialState }: SettingsProviderProps) {
  const [state, dispatch] = useReducer(settingsReducer, initialState ?? createInitialState());

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettingsContext(): SettingsContextValue {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettingsContext must be used within SettingsProvider");
  }
  return context;
}

/**
 * 設定操作用のアクションクリエイター
 */
export function useSettingsActions() {
  const { dispatch } = useSettingsContext();

  return useMemo(
    () => ({
      setActiveScope(scope: ConfigScope) {
        dispatch({ type: "SET_ACTIVE_SCOPE", scope });
      },

      loadDocument(scope: ConfigScope, values: Record<string, SettingsJsonValue>) {
        dispatch({ type: "LOAD_DOCUMENT", scope, values });
      },

      setValue(scope: ConfigScope, key: string, value: SettingsJsonValue) {
        dispatch({ type: "SET_VALUE", scope, key, value });
      },

      removeValue(scope: ConfigScope, key: string) {
        dispatch({ type: "REMOVE_VALUE", scope, key });
      },

      markClean(scope: ConfigScope) {
        dispatch({ type: "MARK_CLEAN", scope });
      },

      setLoading(isLoading: boolean) {
        dispatch({ type: "SET_LOADING", isLoading });
      },

      setError(error: string | null) {
        dispatch({ type: "SET_ERROR", error });
      },

      reset() {
        dispatch({ type: "RESET" });
      },
    }),
    [dispatch]
  );
}
