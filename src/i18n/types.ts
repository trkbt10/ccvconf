/**
 * i18n 型定義
 */

export type Locale = "en" | "ja";

export type SettingTranslation = {
  readonly label: string;
  readonly description: string;
};

export type CategoryTranslation = {
  readonly label: string;
  readonly description: string;
};

export type Translations = {
  readonly settings: Record<string, SettingTranslation>;
  readonly categories: Record<string, CategoryTranslation>;
  readonly ui: {
    readonly add: string;
    readonly delete: string;
    readonly noItems: string;
    readonly noSettings: string;
    readonly export: string;
    readonly import: string;
    readonly preview: string;
    readonly scope: {
      readonly managed: string;
      readonly user: string;
      readonly project: string;
      readonly local: string;
    };
  };
};
