import { describe, it, expect } from "vitest";
import { settingsRegistry, getSettingDefinition } from "./registry.ts";

describe("settingsRegistry", () => {
  it("should return all definitions", () => {
    const definitions = settingsRegistry.getAllDefinitions();
    expect(definitions.length).toBeGreaterThan(0);
  });

  it("should return definition by key", () => {
    const def = settingsRegistry.getByKey("model");
    expect(def).toBeDefined();
    expect(def?.key).toBe("model");
    expect(def?.category).toBe("general");
  });

  it("should return undefined for unknown key", () => {
    const def = settingsRegistry.getByKey("unknown-key");
    expect(def).toBeUndefined();
  });

  it("should filter by category", () => {
    const generalSettings = settingsRegistry.getByCategory("general");
    expect(generalSettings.length).toBeGreaterThan(0);
    expect(generalSettings.every((s) => s.category === "general")).toBe(true);
  });

  it("should filter by scope", () => {
    const userSettings = settingsRegistry.getByScope("user");
    expect(userSettings.length).toBeGreaterThan(0);
    expect(userSettings.every((s) => s.scopes.includes("user"))).toBe(true);
  });

  it("should return all keys", () => {
    const keys = settingsRegistry.getAllKeys();
    expect(keys.length).toBeGreaterThan(0);
    expect(keys).toContain("model");
    expect(keys).toContain("env");
  });
});

describe("getSettingDefinition", () => {
  it("should return definition for valid key", () => {
    const def = getSettingDefinition("model");
    expect(def.key).toBe("model");
    expect(def.valueType.kind).toBe("string");
  });

  it("should throw for unknown key", () => {
    // @ts-expect-error - testing invalid key
    expect(() => getSettingDefinition("invalid")).toThrow();
  });
});
