/**
 * 設定値の型定義
 */

export type StringValueType = {
  readonly kind: "string";
  readonly default?: string;
  readonly placeholder?: string;
  readonly multiline?: boolean;
};

export type BooleanValueType = {
  readonly kind: "boolean";
  readonly default?: boolean;
};

export type NumberValueType = {
  readonly kind: "number";
  readonly default?: number;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
};

export type EnumValueType = {
  readonly kind: "enum";
  readonly options: readonly string[];
  readonly default?: string;
};

export type ArrayValueType = {
  readonly kind: "array";
  readonly itemType: SettingValueType;
};

export type ObjectValueType = {
  readonly kind: "object";
  readonly properties: Readonly<Record<string, SettingValueType>>;
};

export type PermissionRulesValueType = {
  readonly kind: "permission-rules";
};

export type HooksValueType = {
  readonly kind: "hooks";
};

export type KeyValueValueType = {
  readonly kind: "key-value";
  readonly keyPlaceholder?: string;
  readonly valuePlaceholder?: string;
};

export type KeyBooleanValueType = {
  readonly kind: "key-boolean";
  readonly keyPlaceholder?: string;
};

export type CommandObjectValueType = {
  readonly kind: "command-object";
  readonly properties: {
    readonly type: { readonly kind: "enum"; readonly options: readonly string[] };
    readonly command: { readonly kind: "string" };
    readonly padding?: { readonly kind: "number"; readonly default?: number };
  };
};

export type SettingValueType =
  | StringValueType
  | BooleanValueType
  | NumberValueType
  | EnumValueType
  | ArrayValueType
  | ObjectValueType
  | PermissionRulesValueType
  | HooksValueType
  | KeyValueValueType
  | KeyBooleanValueType
  | CommandObjectValueType;

/**
 * 型から実行時の値の型を導出
 */
export type ValueFromType<T extends SettingValueType> = T extends StringValueType
  ? string
  : T extends BooleanValueType
    ? boolean
    : T extends NumberValueType
      ? number
      : T extends EnumValueType
        ? T["options"][number]
        : T extends ArrayValueType
          ? ValueFromType<T["itemType"]>[]
          : T extends ObjectValueType
            ? { [K in keyof T["properties"]]: ValueFromType<T["properties"][K]> }
            : T extends PermissionRulesValueType
              ? PermissionRule[]
              : T extends HooksValueType
                ? HooksConfig
                : T extends KeyValueValueType
                  ? Record<string, string>
                  : T extends KeyBooleanValueType
                    ? Record<string, boolean>
                    : T extends CommandObjectValueType
                      ? CommandObjectValue
                      : never;

/**
 * 権限ルールの型
 */
export type PermissionRule = {
  readonly tool: string;
  readonly prompt?: string;
  readonly path?: string;
};

/**
 * Hooks の型
 */
export type HookCommand = {
  readonly command: string;
  readonly timeout?: number;
};

export type HookMatcher = string | { tool: string };

export type HookConfig = {
  matcher: HookMatcher;
  hooks: {
    pre?: (string | HookCommand)[];
    post?: (string | HookCommand)[];
  };
};

export type HooksConfig = HookConfig[];

/**
 * コマンドオブジェクトの型
 */
export type CommandObjectValue = {
  readonly type: string;
  readonly command: string;
  readonly padding?: number;
};
