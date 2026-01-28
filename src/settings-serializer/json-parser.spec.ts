import { describe, it, expect } from "vitest";
import { parseSettingsJson } from "./json-parser.ts";

describe("parseSettingsJson", () => {
  it("should parse valid JSON", () => {
    const result = parseSettingsJson('{"model": "claude-sonnet"}');
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.model).toBe("claude-sonnet");
    }
  });

  it("should parse empty string as empty object", () => {
    const result = parseSettingsJson("");
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual({});
    }
  });

  it("should parse whitespace as empty object", () => {
    const result = parseSettingsJson("   ");
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual({});
    }
  });

  it("should reject invalid JSON", () => {
    const result = parseSettingsJson("{invalid}");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain("JSON parse error");
    }
  });

  it("should reject array", () => {
    const result = parseSettingsJson("[]");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain("must be a JSON object");
    }
  });

  it("should reject primitive", () => {
    const result = parseSettingsJson('"string"');
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain("must be a JSON object");
    }
  });

  it("should parse complex nested structure", () => {
    const json = JSON.stringify({
      model: "claude-sonnet",
      permissions: {
        allow: [{ tool: "Bash", prompt: "npm test" }],
      },
      env: {
        NODE_ENV: "development",
      },
    });
    const result = parseSettingsJson(json);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.model).toBe("claude-sonnet");
      expect(result.data.permissions).toBeDefined();
      expect(result.data.env).toBeDefined();
    }
  });
});
