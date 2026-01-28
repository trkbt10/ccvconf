import { describe, it, expect } from "vitest";
import {
  parsePermissionRule,
  serializePermissionRule,
  parsePermissionRules,
  serializePermissionRules,
} from "./permission-parser";

describe("permission-parser", () => {
  describe("parsePermissionRule", () => {
    it("parses tool with prompt", () => {
      expect(parsePermissionRule("Bash(npm run lint)")).toEqual({
        tool: "Bash",
        prompt: "npm run lint",
      });
    });

    it("parses tool with path for Read", () => {
      expect(parsePermissionRule("Read(./.env)")).toEqual({
        tool: "Read",
        path: "./.env",
      });
    });

    it("parses tool with path for Write", () => {
      expect(parsePermissionRule("Write(./secrets/**)")).toEqual({
        tool: "Write",
        path: "./secrets/**",
      });
    });

    it("parses tool with glob pattern for Glob", () => {
      expect(parsePermissionRule("Glob(**/*.ts)")).toEqual({
        tool: "Glob",
        path: "**/*.ts",
      });
    });

    it("parses WebFetch with domain", () => {
      expect(parsePermissionRule("WebFetch(domain:github.com)")).toEqual({
        tool: "WebFetch",
        prompt: "domain:github.com",
      });
    });

    it("parses simple tool name", () => {
      expect(parsePermissionRule("mcp__typescript-tools")).toEqual({
        tool: "mcp__typescript-tools",
      });
    });

    it("parses Skill tool", () => {
      expect(parsePermissionRule("Skill(ts-refine)")).toEqual({
        tool: "Skill",
        prompt: "ts-refine",
      });
    });

    it("handles wildcard in prompt", () => {
      expect(parsePermissionRule("Bash(npm run test *)")).toEqual({
        tool: "Bash",
        prompt: "npm run test *",
      });
    });

    it("parses NotebookRead (simple tool name)", () => {
      expect(parsePermissionRule("NotebookRead")).toEqual({
        tool: "NotebookRead",
      });
    });

    it("parses NotebookEdit (simple tool name)", () => {
      expect(parsePermissionRule("NotebookEdit")).toEqual({
        tool: "NotebookEdit",
      });
    });

    it("parses Bash with colon in prompt", () => {
      expect(parsePermissionRule("Bash(ls:*)")).toEqual({
        tool: "Bash",
        prompt: "ls:*",
      });
    });
  });

  describe("serializePermissionRule", () => {
    it("serializes tool with prompt", () => {
      expect(serializePermissionRule({ tool: "Bash", prompt: "npm run lint" })).toBe("Bash(npm run lint)");
    });

    it("serializes tool with path", () => {
      expect(serializePermissionRule({ tool: "Read", path: "./.env" })).toBe("Read(./.env)");
    });

    it("serializes simple tool", () => {
      expect(serializePermissionRule({ tool: "mcp__server" })).toBe("mcp__server");
    });

    it("prefers path over prompt when both exist", () => {
      expect(serializePermissionRule({ tool: "Read", path: "./.env", prompt: "ignored" })).toBe("Read(./.env)");
    });
  });

  describe("parsePermissionRules", () => {
    it("parses array of strings", () => {
      const input = ["Bash(npm run lint)", "Read(./.env)", "mcp__tools"];
      expect(parsePermissionRules(input)).toEqual([
        { tool: "Bash", prompt: "npm run lint" },
        { tool: "Read", path: "./.env" },
        { tool: "mcp__tools" },
      ]);
    });

    it("handles already parsed objects", () => {
      const input = [{ tool: "Bash", prompt: "npm test" }, "Read(./.env)"];
      expect(parsePermissionRules(input)).toEqual([
        { tool: "Bash", prompt: "npm test" },
        { tool: "Read", path: "./.env" },
      ]);
    });

    it("returns empty array for non-array input", () => {
      expect(parsePermissionRules(null)).toEqual([]);
      expect(parsePermissionRules(undefined)).toEqual([]);
      expect(parsePermissionRules("string")).toEqual([]);
    });
  });

  describe("serializePermissionRules", () => {
    it("serializes array of rules", () => {
      const input = [{ tool: "Bash", prompt: "npm run lint" }, { tool: "Read", path: "./.env" }, { tool: "mcp__tools" }];
      expect(serializePermissionRules(input)).toEqual(["Bash(npm run lint)", "Read(./.env)", "mcp__tools"]);
    });
  });

  describe("round-trip", () => {
    it("maintains integrity through parse and serialize", () => {
      const original = ["Bash(npm run lint)", "Read(./.env)", "mcp__typescript-tools", "WebFetch(domain:github.com)"];

      const parsed = parsePermissionRules(original);
      const serialized = serializePermissionRules(parsed);

      expect(serialized).toEqual(original);
    });
  });

  describe("real Claude Code settings", () => {
    it("parses deny array correctly", () => {
      const deny = ["Bash(rm -rf /)", "NotebookRead", "NotebookEdit"];

      const parsed = parsePermissionRules(deny);

      expect(parsed).toHaveLength(3);
      expect(parsed).toEqual([
        { tool: "Bash", prompt: "rm -rf /" },
        { tool: "NotebookRead" },
        { tool: "NotebookEdit" },
      ]);
    });

    it("parses allow array with colons correctly", () => {
      const allow = [
        "mcp__typescript-tools",
        "Bash(ls:*)",
        "Bash(cat:*)",
        "WebFetch(domain:github.com)",
      ];

      const parsed = parsePermissionRules(allow);

      expect(parsed).toHaveLength(4);
      expect(parsed[0]).toEqual({ tool: "mcp__typescript-tools" });
      expect(parsed[1]).toEqual({ tool: "Bash", prompt: "ls:*" });
      expect(parsed[2]).toEqual({ tool: "Bash", prompt: "cat:*" });
      expect(parsed[3]).toEqual({ tool: "WebFetch", prompt: "domain:github.com" });
    });
  });
});
