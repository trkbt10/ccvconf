import { describe, it, expect } from "vitest";
import {
  createEmptyDocument,
  createDocument,
  updateDocumentValue,
  removeDocumentValue,
  markDocumentClean,
  getNestedValue,
  setNestedValue,
} from "./settings-document.ts";

describe("createEmptyDocument", () => {
  it("should create empty document", () => {
    const doc = createEmptyDocument("user");
    expect(doc.scope).toBe("user");
    expect(doc.values).toEqual({});
    expect(doc.isDirty).toBe(false);
  });
});

describe("createDocument", () => {
  it("should create document with values", () => {
    const doc = createDocument("project", { model: "claude-sonnet" });
    expect(doc.scope).toBe("project");
    expect(doc.values.model).toBe("claude-sonnet");
    expect(doc.isDirty).toBe(false);
  });
});

describe("updateDocumentValue", () => {
  it("should update value and set dirty", () => {
    const doc = createEmptyDocument("user");
    const updated = updateDocumentValue(doc, "model", "claude-opus");
    expect(updated.values.model).toBe("claude-opus");
    expect(updated.isDirty).toBe(true);
  });

  it("should not mutate original document", () => {
    const doc = createEmptyDocument("user");
    updateDocumentValue(doc, "model", "claude-opus");
    expect(doc.values.model).toBeUndefined();
    expect(doc.isDirty).toBe(false);
  });
});

describe("removeDocumentValue", () => {
  it("should remove value and set dirty", () => {
    const doc = createDocument("user", { model: "claude-sonnet", language: "ja" });
    const updated = removeDocumentValue(doc, "model");
    expect(updated.values.model).toBeUndefined();
    expect(updated.values.language).toBe("ja");
    expect(updated.isDirty).toBe(true);
  });
});

describe("markDocumentClean", () => {
  it("should clear dirty flag", () => {
    const doc = updateDocumentValue(createEmptyDocument("user"), "model", "test");
    expect(doc.isDirty).toBe(true);
    const clean = markDocumentClean(doc);
    expect(clean.isDirty).toBe(false);
    expect(clean.values.model).toBe("test");
  });
});

describe("getNestedValue", () => {
  it("should get top-level value", () => {
    const doc = createDocument("user", { model: "claude-sonnet" });
    expect(getNestedValue(doc, "model")).toBe("claude-sonnet");
  });

  it("should get nested value", () => {
    const doc = createDocument("user", {
      permissions: { allow: [{ tool: "Bash" }] },
    });
    expect(getNestedValue(doc, "permissions.allow")).toEqual([{ tool: "Bash" }]);
  });

  it("should return undefined for missing value", () => {
    const doc = createEmptyDocument("user");
    expect(getNestedValue(doc, "model")).toBeUndefined();
  });

  it("should return undefined for missing nested value", () => {
    const doc = createDocument("user", { permissions: {} });
    expect(getNestedValue(doc, "permissions.allow")).toBeUndefined();
  });
});

describe("setNestedValue", () => {
  it("should set top-level value", () => {
    const doc = createEmptyDocument("user");
    const updated = setNestedValue(doc, "model", "claude-opus");
    expect(updated.values.model).toBe("claude-opus");
    expect(updated.isDirty).toBe(true);
  });

  it("should set nested value", () => {
    const doc = createEmptyDocument("user");
    const updated = setNestedValue(doc, "permissions.allow", [{ tool: "Bash" }]);
    expect(getNestedValue(updated, "permissions.allow")).toEqual([{ tool: "Bash" }]);
  });

  it("should create intermediate objects", () => {
    const doc = createEmptyDocument("user");
    const updated = setNestedValue(doc, "sandbox.network.allowedHosts", ["example.com"]);
    expect(getNestedValue(updated, "sandbox.network.allowedHosts")).toEqual(["example.com"]);
  });
});
