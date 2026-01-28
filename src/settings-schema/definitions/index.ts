/**
 * 設定定義のエントリポイント
 */

export { generalSettings } from "./general.ts";
export { modelSettings } from "./model.ts";
export { permissionsSettings } from "./permissions.ts";
export { environmentSettings } from "./environment.ts";
export { hooksSettings } from "./hooks.ts";
export { sandboxSettings } from "./sandbox.ts";
export { attributionSettings } from "./attribution.ts";
export { mcpSettings } from "./mcp.ts";
export { uiSettings } from "./ui.ts";
export { pluginsSettings } from "./plugins.ts";
export { advancedSettings } from "./advanced.ts";

import { generalSettings } from "./general.ts";
import { modelSettings } from "./model.ts";
import { permissionsSettings } from "./permissions.ts";
import { environmentSettings } from "./environment.ts";
import { hooksSettings } from "./hooks.ts";
import { sandboxSettings } from "./sandbox.ts";
import { attributionSettings } from "./attribution.ts";
import { mcpSettings } from "./mcp.ts";
import { uiSettings } from "./ui.ts";
import { pluginsSettings } from "./plugins.ts";
import { advancedSettings } from "./advanced.ts";

/**
 * すべての設定定義を統合
 */
export const allSettings = {
  ...generalSettings,
  ...modelSettings,
  ...permissionsSettings,
  ...environmentSettings,
  ...hooksSettings,
  ...sandboxSettings,
  ...attributionSettings,
  ...mcpSettings,
  ...uiSettings,
  ...pluginsSettings,
  ...advancedSettings,
} as const;

export type AllSettingKeys = keyof typeof allSettings;
