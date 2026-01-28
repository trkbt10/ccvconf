import { describe, it, expect } from "vitest";
import { validateValueType, validateSettingValue } from "./validation.ts";
import { getSettingDefinition } from "@/settings-schema/registry.ts";

describe("validateValueType", () => {
  describe("string", () => {
    it("should validate string", () => {
      const result = validateValueType("test", { kind: "string" }, "test");
      expect(result.valid).toBe(true);
    });

    it("should reject non-string", () => {
      const result = validateValueType(123, { kind: "string" }, "test");
      expect(result.valid).toBe(false);
    });
  });

  describe("boolean", () => {
    it("should validate boolean", () => {
      const result = validateValueType(true, { kind: "boolean" }, "test");
      expect(result.valid).toBe(true);
    });

    it("should reject non-boolean", () => {
      const result = validateValueType("true", { kind: "boolean" }, "test");
      expect(result.valid).toBe(false);
    });
  });

  describe("number", () => {
    it("should validate number", () => {
      const result = validateValueType(42, { kind: "number" }, "test");
      expect(result.valid).toBe(true);
    });

    it("should validate number with min/max", () => {
      const result = validateValueType(50, { kind: "number", min: 0, max: 100 }, "test");
      expect(result.valid).toBe(true);
    });

    it("should reject number below min", () => {
      const result = validateValueType(-1, { kind: "number", min: 0 }, "test");
      expect(result.valid).toBe(false);
    });

    it("should reject number above max", () => {
      const result = validateValueType(101, { kind: "number", max: 100 }, "test");
      expect(result.valid).toBe(false);
    });
  });

  describe("enum", () => {
    it("should validate valid enum value", () => {
      const result = validateValueType("a", { kind: "enum", options: ["a", "b", "c"] }, "test");
      expect(result.valid).toBe(true);
    });

    it("should reject invalid enum value", () => {
      const result = validateValueType("d", { kind: "enum", options: ["a", "b", "c"] }, "test");
      expect(result.valid).toBe(false);
    });
  });

  describe("array", () => {
    it("should validate array of strings", () => {
      const result = validateValueType(["a", "b"], { kind: "array", itemType: { kind: "string" } }, "test");
      expect(result.valid).toBe(true);
    });

    it("should reject non-array", () => {
      const result = validateValueType("not array", { kind: "array", itemType: { kind: "string" } }, "test");
      expect(result.valid).toBe(false);
    });

    it("should reject array with wrong item type", () => {
      const result = validateValueType([1, 2, 3], { kind: "array", itemType: { kind: "string" } }, "test");
      expect(result.valid).toBe(false);
    });
  });

  describe("key-value", () => {
    it("should validate key-value object", () => {
      const result = validateValueType({ KEY: "value" }, { kind: "key-value" }, "test");
      expect(result.valid).toBe(true);
    });

    it("should reject non-object", () => {
      const result = validateValueType("not object", { kind: "key-value" }, "test");
      expect(result.valid).toBe(false);
    });

    it("should reject object with non-string values", () => {
      const result = validateValueType({ KEY: 123 }, { kind: "key-value" }, "test");
      expect(result.valid).toBe(false);
    });
  });

  describe("permission-rules", () => {
    it("should validate permission rules", () => {
      const result = validateValueType([{ tool: "Bash" }], { kind: "permission-rules" }, "test");
      expect(result.valid).toBe(true);
    });

    it("should validate permission rules with prompt", () => {
      const result = validateValueType([{ tool: "Bash", prompt: "npm test" }], { kind: "permission-rules" }, "test");
      expect(result.valid).toBe(true);
    });

    it("should reject missing tool", () => {
      const result = validateValueType([{ prompt: "npm test" }], { kind: "permission-rules" }, "test");
      expect(result.valid).toBe(false);
    });
  });

  describe("hooks", () => {
    it("should validate hooks", () => {
      const result = validateValueType(
        [{ matcher: { tool: "Bash" }, hooks: { pre: ["echo pre"] } }],
        { kind: "hooks" },
        "test"
      );
      expect(result.valid).toBe(true);
    });

    it("should reject missing matcher", () => {
      const result = validateValueType([{ hooks: {} }], { kind: "hooks" }, "test");
      expect(result.valid).toBe(false);
    });

    it("should reject missing hooks", () => {
      const result = validateValueType([{ matcher: "PreToolUse" }], { kind: "hooks" }, "test");
      expect(result.valid).toBe(false);
    });
  });
});

describe("validateSettingValue", () => {
  it("should validate model setting", () => {
    const def = getSettingDefinition("model");
    const result = validateSettingValue("claude-opus-4-0-20250514", def);
    expect(result.valid).toBe(true);
  });

  it("should validate cleanupPeriodDays", () => {
    const def = getSettingDefinition("cleanupPeriodDays");
    const result = validateSettingValue(30, def);
    expect(result.valid).toBe(true);
  });

  it("should reject invalid cleanupPeriodDays", () => {
    const def = getSettingDefinition("cleanupPeriodDays");
    const result = validateSettingValue(500, def);
    expect(result.valid).toBe(false);
  });
});
