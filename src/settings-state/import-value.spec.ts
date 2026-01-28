import { describe, it, expect } from "vitest";
import { createInitialState, settingsReducer } from "./settings-reducer";
import { getNestedValue } from "./settings-document";

describe("Import value reflection", () => {
  describe("loadDocument action", () => {
    it("loads flat values correctly", () => {
      const initialState = createInitialState();
      const importedData = {
        language: "japanese",
        outputStyle: "Explanatory",
      };

      const newState = settingsReducer(initialState, {
        type: "LOAD_DOCUMENT",
        scope: "user",
        values: importedData,
      });

      expect(newState.documents.user.values).toEqual(importedData);
      expect(getNestedValue(newState.documents.user, "language")).toBe("japanese");
      expect(getNestedValue(newState.documents.user, "outputStyle")).toBe("Explanatory");
    });

    it("loads nested values correctly", () => {
      const initialState = createInitialState();
      const importedData = {
        permissions: {
          defaultMode: "ask",
          allow: ["Read"],
          deny: ["Write"],
        },
      };

      const newState = settingsReducer(initialState, {
        type: "LOAD_DOCUMENT",
        scope: "user",
        values: importedData,
      });

      expect(getNestedValue(newState.documents.user, "permissions")).toEqual({
        defaultMode: "ask",
        allow: ["Read"],
        deny: ["Write"],
      });
      expect(getNestedValue(newState.documents.user, "permissions.defaultMode")).toBe("ask");
      expect(getNestedValue(newState.documents.user, "permissions.allow")).toEqual(["Read"]);
    });

    it("replaces previous values on reload", () => {
      const initialState = createInitialState();

      // First import
      const state1 = settingsReducer(initialState, {
        type: "LOAD_DOCUMENT",
        scope: "user",
        values: { language: "japanese" },
      });

      // Second import - should replace, not merge
      const state2 = settingsReducer(state1, {
        type: "LOAD_DOCUMENT",
        scope: "user",
        values: { outputStyle: "Explanatory" },
      });

      expect(getNestedValue(state2.documents.user, "language")).toBeUndefined();
      expect(getNestedValue(state2.documents.user, "outputStyle")).toBe("Explanatory");
    });
  });

  describe("useSettingValue resolution", () => {
    it("returns value from activeScope when loaded", () => {
      const initialState = createInitialState();
      // activeScope defaults to "user"
      expect(initialState.activeScope).toBe("user");

      const newState = settingsReducer(initialState, {
        type: "LOAD_DOCUMENT",
        scope: "user",
        values: { language: "japanese" },
      });

      // Value should be retrievable
      const value = getNestedValue(newState.documents.user, "language");
      expect(value).toBe("japanese");
    });
  });
});
