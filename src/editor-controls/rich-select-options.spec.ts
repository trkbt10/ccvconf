import { describe, it, expect } from "vitest";
import {
  getToolArgumentType,
  getToolPlaceholder,
  TOOL_OPTIONS,
  TOOL_OPTIONS_WITH_ARG_TYPE,
} from "./rich-select-options";

/**
 * ツール引数タイプのテスト
 *
 * ドキュメント: https://docs.anthropic.com/en/docs/claude-code/settings
 */

describe("rich-select-options", () => {
  describe("getToolArgumentType", () => {
    describe("none type (no arguments)", () => {
      it("returns none for NotebookRead", () => {
        expect(getToolArgumentType("NotebookRead")).toBe("none");
      });

      it("returns none for NotebookEdit", () => {
        expect(getToolArgumentType("NotebookEdit")).toBe("none");
      });

      it("returns none for WebSearch", () => {
        expect(getToolArgumentType("WebSearch")).toBe("none");
      });

      it("returns none for AskUserQuestion", () => {
        expect(getToolArgumentType("AskUserQuestion")).toBe("none");
      });

      it("returns none for mcp__* (all MCP)", () => {
        expect(getToolArgumentType("mcp__*")).toBe("none");
      });

      it("returns none for mcp__typescript-tools", () => {
        expect(getToolArgumentType("mcp__typescript-tools")).toBe("none");
      });

      it("returns none for mcp__custom-server", () => {
        expect(getToolArgumentType("mcp__custom-server")).toBe("none");
      });
    });

    describe("prompt type (command patterns)", () => {
      it("returns prompt for Bash", () => {
        expect(getToolArgumentType("Bash")).toBe("prompt");
      });

      it("returns prompt for Task", () => {
        expect(getToolArgumentType("Task")).toBe("prompt");
      });

      it("returns prompt for Skill", () => {
        expect(getToolArgumentType("Skill")).toBe("prompt");
      });
    });

    describe("path type (file paths)", () => {
      it("returns path for Read", () => {
        expect(getToolArgumentType("Read")).toBe("path");
      });

      it("returns path for Write", () => {
        expect(getToolArgumentType("Write")).toBe("path");
      });

      it("returns path for Edit", () => {
        expect(getToolArgumentType("Edit")).toBe("path");
      });

      it("returns path for Glob", () => {
        expect(getToolArgumentType("Glob")).toBe("path");
      });

      it("returns path for Grep", () => {
        expect(getToolArgumentType("Grep")).toBe("path");
      });
    });

    describe("optional-prompt type", () => {
      it("returns optional-prompt for WebFetch", () => {
        expect(getToolArgumentType("WebFetch")).toBe("optional-prompt");
      });
    });

    describe("unknown tools", () => {
      it("returns prompt for unknown tools (flexible fallback)", () => {
        expect(getToolArgumentType("UnknownTool")).toBe("prompt");
      });

      it("returns prompt for custom MCP-like tools without mcp__ prefix", () => {
        expect(getToolArgumentType("CustomServer")).toBe("prompt");
      });
    });
  });

  describe("getToolPlaceholder", () => {
    it("returns placeholder for Bash", () => {
      expect(getToolPlaceholder("Bash")).toBe("npm run *, git commit *");
    });

    it("returns placeholder for Read", () => {
      expect(getToolPlaceholder("Read")).toBe("./.env, ./secrets/**");
    });

    it("returns placeholder for WebFetch", () => {
      expect(getToolPlaceholder("WebFetch")).toBe("domain:github.com");
    });

    it("returns placeholder for Skill", () => {
      expect(getToolPlaceholder("Skill")).toBe("ts-refine");
    });

    it("returns undefined for NotebookRead (no arguments)", () => {
      expect(getToolPlaceholder("NotebookRead")).toBeUndefined();
    });

    it("returns undefined for unknown tools", () => {
      expect(getToolPlaceholder("UnknownTool")).toBeUndefined();
    });
  });

  describe("TOOL_OPTIONS", () => {
    it("contains all expected tools", () => {
      const toolNames = TOOL_OPTIONS.map((opt) => opt.value);

      expect(toolNames).toContain("Bash");
      expect(toolNames).toContain("Read");
      expect(toolNames).toContain("Write");
      expect(toolNames).toContain("Edit");
      expect(toolNames).toContain("Glob");
      expect(toolNames).toContain("Grep");
      expect(toolNames).toContain("WebFetch");
      expect(toolNames).toContain("WebSearch");
      expect(toolNames).toContain("Task");
      expect(toolNames).toContain("Skill");
      expect(toolNames).toContain("NotebookRead");
      expect(toolNames).toContain("NotebookEdit");
      expect(toolNames).toContain("AskUserQuestion");
      expect(toolNames).toContain("mcp__*");
    });

    it("does not include argType in TOOL_OPTIONS (backward compat)", () => {
      TOOL_OPTIONS.forEach((opt) => {
        expect(opt).not.toHaveProperty("argType");
      });
    });
  });

  describe("TOOL_OPTIONS_WITH_ARG_TYPE", () => {
    it("all options have argType defined", () => {
      TOOL_OPTIONS_WITH_ARG_TYPE.forEach((opt) => {
        expect(opt.argType).toBeDefined();
        expect(["none", "prompt", "path", "optional-prompt"]).toContain(opt.argType);
      });
    });

    it("prompt type tools have placeholder", () => {
      const promptTools = TOOL_OPTIONS_WITH_ARG_TYPE.filter((opt) => opt.argType === "prompt");
      promptTools.forEach((opt) => {
        expect(opt.placeholder).toBeDefined();
      });
    });

    it("path type tools have placeholder", () => {
      const pathTools = TOOL_OPTIONS_WITH_ARG_TYPE.filter((opt) => opt.argType === "path");
      pathTools.forEach((opt) => {
        expect(opt.placeholder).toBeDefined();
      });
    });

    it("none type tools do not have placeholder", () => {
      const noneTools = TOOL_OPTIONS_WITH_ARG_TYPE.filter((opt) => opt.argType === "none");
      noneTools.forEach((opt) => {
        expect(opt.placeholder).toBeUndefined();
      });
    });
  });
});
