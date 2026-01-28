/**
 * 設定値のバリデーション
 */

import type { SettingDefinition } from "@/settings-schema/setting-definition.ts";
import type { SettingValueType } from "@/settings-schema/value-type.ts";
import type { SettingsJsonValue } from "@/settings-state/settings-document.ts";

export type ValidationResult = { valid: true } | { valid: false; errors: string[] };

/**
 * 設定値をバリデート
 */
export function validateSettingValue(value: SettingsJsonValue, definition: SettingDefinition): ValidationResult {
  return validateValueType(value, definition.valueType, definition.key);
}

/**
 * 値の型をバリデート
 */
export function validateValueType(
  value: SettingsJsonValue,
  valueType: SettingValueType,
  path: string
): ValidationResult {
  switch (valueType.kind) {
    case "string":
      return validateString(value, path);

    case "boolean":
      return validateBoolean(value, path);

    case "number":
      return validateNumber(value, valueType, path);

    case "enum":
      return validateEnum(value, valueType.options, path);

    case "array":
      return validateArray(value, valueType.itemType, path);

    case "object":
      return validateObject(value, valueType.properties, path);

    case "permission-rules":
      return validatePermissionRules(value, path);

    case "hooks":
      return validateHooks(value, path);

    case "key-value":
      return validateKeyValue(value, path);

    default:
      return { valid: true };
  }
}

function validateString(value: SettingsJsonValue, path: string): ValidationResult {
  if (typeof value !== "string") {
    return { valid: false, errors: [`${path}: expected string, got ${typeof value}`] };
  }
  return { valid: true };
}

function validateBoolean(value: SettingsJsonValue, path: string): ValidationResult {
  if (typeof value !== "boolean") {
    return { valid: false, errors: [`${path}: expected boolean, got ${typeof value}`] };
  }
  return { valid: true };
}

function validateNumber(
  value: SettingsJsonValue,
  valueType: { min?: number; max?: number },
  path: string
): ValidationResult {
  if (typeof value !== "number") {
    return { valid: false, errors: [`${path}: expected number, got ${typeof value}`] };
  }

  const errors: string[] = [];

  if (valueType.min !== undefined && value < valueType.min) {
    errors.push(`${path}: value ${value} is less than minimum ${valueType.min}`);
  }

  if (valueType.max !== undefined && value > valueType.max) {
    errors.push(`${path}: value ${value} is greater than maximum ${valueType.max}`);
  }

  return errors.length > 0 ? { valid: false, errors } : { valid: true };
}

function validateEnum(value: SettingsJsonValue, options: readonly string[], path: string): ValidationResult {
  if (typeof value !== "string") {
    return { valid: false, errors: [`${path}: expected string, got ${typeof value}`] };
  }

  if (!options.includes(value)) {
    return {
      valid: false,
      errors: [`${path}: "${value}" is not one of: ${options.join(", ")}`],
    };
  }

  return { valid: true };
}

function validateArray(value: SettingsJsonValue, itemType: SettingValueType, path: string): ValidationResult {
  if (!Array.isArray(value)) {
    return { valid: false, errors: [`${path}: expected array, got ${typeof value}`] };
  }

  const errors: string[] = [];

  for (let i = 0; i < value.length; i++) {
    const item = value[i];
    if (item !== undefined) {
      const result = validateValueType(item, itemType, `${path}[${i}]`);
      if (!result.valid) {
        errors.push(...result.errors);
      }
    }
  }

  return errors.length > 0 ? { valid: false, errors } : { valid: true };
}

function validateObject(
  value: SettingsJsonValue,
  properties: Record<string, SettingValueType>,
  path: string
): ValidationResult {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return { valid: false, errors: [`${path}: expected object`] };
  }

  const errors: string[] = [];

  for (const [key, propType] of Object.entries(properties)) {
    const propValue = value[key];
    if (propValue !== undefined) {
      const result = validateValueType(propValue, propType, `${path}.${key}`);
      if (!result.valid) {
        errors.push(...result.errors);
      }
    }
  }

  return errors.length > 0 ? { valid: false, errors } : { valid: true };
}

function validatePermissionRules(value: SettingsJsonValue, path: string): ValidationResult {
  if (!Array.isArray(value)) {
    return { valid: false, errors: [`${path}: expected array of permission rules`] };
  }

  const errors: string[] = [];

  for (let i = 0; i < value.length; i++) {
    const rule = value[i];
    if (typeof rule !== "object" || rule === null || Array.isArray(rule)) {
      errors.push(`${path}[${i}]: expected object`);
      continue;
    }

    // tool は必須（文字列のみ）
    if (typeof rule["tool"] !== "string") {
      errors.push(`${path}[${i}].tool: expected string`);
    }

    // prompt はオプショナル
    if (rule["prompt"] !== undefined && typeof rule["prompt"] !== "string") {
      errors.push(`${path}[${i}].prompt: expected string`);
    }

    // path はオプショナル
    if (rule["path"] !== undefined && typeof rule["path"] !== "string") {
      errors.push(`${path}[${i}].path: expected string`);
    }
  }

  return errors.length > 0 ? { valid: false, errors } : { valid: true };
}

function validateHooks(value: SettingsJsonValue, path: string): ValidationResult {
  if (!Array.isArray(value)) {
    return { valid: false, errors: [`${path}: expected array of hook configs`] };
  }

  const errors: string[] = [];

  for (let i = 0; i < value.length; i++) {
    const hookConfig = value[i];
    if (typeof hookConfig !== "object" || hookConfig === null || Array.isArray(hookConfig)) {
      errors.push(`${path}[${i}]: expected object`);
      continue;
    }

    // matcher は必須
    const matcher = hookConfig["matcher"];
    const matcherValid = matcher !== undefined && (typeof matcher === "string" || typeof matcher === "object");
    if (!matcherValid) {
      errors.push(
        matcher === undefined ? `${path}[${i}].matcher: required` : `${path}[${i}].matcher: expected string or object`
      );
    }

    // hooks は必須
    const hooks = hookConfig["hooks"];
    const hooksValid = hooks !== undefined && typeof hooks === "object" && hooks !== null && !Array.isArray(hooks);
    if (!hooksValid) {
      errors.push(hooks === undefined ? `${path}[${i}].hooks: required` : `${path}[${i}].hooks: expected object`);
    }
  }

  return errors.length > 0 ? { valid: false, errors } : { valid: true };
}

function validateKeyValue(value: SettingsJsonValue, path: string): ValidationResult {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return { valid: false, errors: [`${path}: expected object`] };
  }

  const errors: string[] = [];

  for (const [key, val] of Object.entries(value)) {
    if (typeof val !== "string") {
      errors.push(`${path}.${key}: expected string value, got ${typeof val}`);
    }
  }

  return errors.length > 0 ? { valid: false, errors } : { valid: true };
}
