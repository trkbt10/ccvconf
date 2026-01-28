import { describe, it, expect } from "vitest";
import {
  parsePermissionRule,
  serializePermissionRule,
  parsePermissionRules,
  serializePermissionRules,
} from "./permission-parser";

/**
 * テストケースはClaude Codeドキュメントに基づく:
 * https://docs.anthropic.com/en/docs/claude-code/settings
 *
 * 形式: Tool または Tool(specifier)
 */

describe("permission-parser", () => {
  describe("parsePermissionRule", () => {
    describe("basic tool names (no arguments)", () => {
      it("parses Bash", () => {
        expect(parsePermissionRule("Bash")).toEqual({ tool: "Bash" });
      });

      it("parses WebFetch", () => {
        expect(parsePermissionRule("WebFetch")).toEqual({ tool: "WebFetch" });
      });

      it("parses Read", () => {
        expect(parsePermissionRule("Read")).toEqual({ tool: "Read" });
      });

      it("parses NotebookRead", () => {
        expect(parsePermissionRule("NotebookRead")).toEqual({ tool: "NotebookRead" });
      });

      it("parses NotebookEdit", () => {
        expect(parsePermissionRule("NotebookEdit")).toEqual({ tool: "NotebookEdit" });
      });
    });

    describe("wildcard syntax", () => {
      it("parses Bash(*) as wildcard", () => {
        expect(parsePermissionRule("Bash(*)")).toEqual({ tool: "Bash", prompt: "*" });
      });

      it("parses WebFetch(*) as wildcard", () => {
        expect(parsePermissionRule("WebFetch(*)")).toEqual({ tool: "WebFetch", prompt: "*" });
      });

      it("parses MCP(*) as wildcard", () => {
        expect(parsePermissionRule("MCP(*)")).toEqual({ tool: "MCP", prompt: "*" });
      });

      it("parses Task(*) as wildcard", () => {
        expect(parsePermissionRule("Task(*)")).toEqual({ tool: "Task", prompt: "*" });
      });

      it("parses Skill(*) as wildcard", () => {
        expect(parsePermissionRule("Skill(*)")).toEqual({ tool: "Skill", prompt: "*" });
      });
    });

    describe("Bash with command patterns", () => {
      it("parses exact command: Bash(npm run build)", () => {
        expect(parsePermissionRule("Bash(npm run build)")).toEqual({
          tool: "Bash",
          prompt: "npm run build",
        });
      });

      it("parses exact command: Bash(npm run lint)", () => {
        expect(parsePermissionRule("Bash(npm run lint)")).toEqual({
          tool: "Bash",
          prompt: "npm run lint",
        });
      });

      it("parses trailing wildcard: Bash(npm run *)", () => {
        expect(parsePermissionRule("Bash(npm run *)")).toEqual({
          tool: "Bash",
          prompt: "npm run *",
        });
      });

      it("parses trailing wildcard: Bash(git commit *)", () => {
        expect(parsePermissionRule("Bash(git commit *)")).toEqual({
          tool: "Bash",
          prompt: "git commit *",
        });
      });

      it("parses middle wildcard: Bash(git * main)", () => {
        expect(parsePermissionRule("Bash(git * main)")).toEqual({
          tool: "Bash",
          prompt: "git * main",
        });
      });

      it("parses leading wildcard: Bash(* --version)", () => {
        expect(parsePermissionRule("Bash(* --version)")).toEqual({
          tool: "Bash",
          prompt: "* --version",
        });
      });

      it("parses multiple wildcards: Bash(* --help *)", () => {
        expect(parsePermissionRule("Bash(* --help *)")).toEqual({
          tool: "Bash",
          prompt: "* --help *",
        });
      });

      it("parses dangerous command: Bash(rm -rf /)", () => {
        expect(parsePermissionRule("Bash(rm -rf /)")).toEqual({
          tool: "Bash",
          prompt: "rm -rf /",
        });
      });

      it("parses curl pattern: Bash(curl *)", () => {
        expect(parsePermissionRule("Bash(curl *)")).toEqual({
          tool: "Bash",
          prompt: "curl *",
        });
      });

      it("parses git push pattern: Bash(git push *)", () => {
        expect(parsePermissionRule("Bash(git push *)")).toEqual({
          tool: "Bash",
          prompt: "git push *",
        });
      });
    });

    describe("legacy colon syntax (deprecated)", () => {
      it("parses legacy syntax: Bash(npm run:*)", () => {
        // ドキュメント: "Deprecated legacy syntax: Bash(npm run:*) (equivalent to ` *`)"
        expect(parsePermissionRule("Bash(npm run:*)")).toEqual({
          tool: "Bash",
          prompt: "npm run:*",
        });
      });

      it("parses legacy syntax: Bash(ls:*)", () => {
        expect(parsePermissionRule("Bash(ls:*)")).toEqual({
          tool: "Bash",
          prompt: "ls:*",
        });
      });

      it("parses legacy syntax: Bash(cat:*)", () => {
        expect(parsePermissionRule("Bash(cat:*)")).toEqual({
          tool: "Bash",
          prompt: "cat:*",
        });
      });
    });

    describe("Read/Write/Edit with path patterns", () => {
      it("parses Read with single file: Read(./.env)", () => {
        expect(parsePermissionRule("Read(./.env)")).toEqual({
          tool: "Read",
          path: "./.env",
        });
      });

      it("parses Read with dot env wildcard: Read(./.env.*)", () => {
        expect(parsePermissionRule("Read(./.env.*)")).toEqual({
          tool: "Read",
          path: "./.env.*",
        });
      });

      it("parses Read with recursive glob: Read(./secrets/**)", () => {
        expect(parsePermissionRule("Read(./secrets/**)")).toEqual({
          tool: "Read",
          path: "./secrets/**",
        });
      });

      it("parses Read with home directory: Read(~/.zshrc)", () => {
        expect(parsePermissionRule("Read(~/.zshrc)")).toEqual({
          tool: "Read",
          path: "~/.zshrc",
        });
      });

      it("parses Write with recursive glob: Write(./secrets/**)", () => {
        expect(parsePermissionRule("Write(./secrets/**)")).toEqual({
          tool: "Write",
          path: "./secrets/**",
        });
      });

      it("parses Edit with recursive glob: Edit(./src/**)", () => {
        expect(parsePermissionRule("Edit(./src/**)")).toEqual({
          tool: "Edit",
          path: "./src/**",
        });
      });

      it("parses Glob with pattern: Glob(**/*.ts)", () => {
        expect(parsePermissionRule("Glob(**/*.ts)")).toEqual({
          tool: "Glob",
          path: "**/*.ts",
        });
      });

      it("parses Grep with pattern: Grep(./src/**)", () => {
        expect(parsePermissionRule("Grep(./src/**)")).toEqual({
          tool: "Grep",
          path: "./src/**",
        });
      });
    });

    describe("WebFetch with domain patterns", () => {
      it("parses WebFetch with domain: WebFetch(domain:example.com)", () => {
        expect(parsePermissionRule("WebFetch(domain:example.com)")).toEqual({
          tool: "WebFetch",
          prompt: "domain:example.com",
        });
      });

      it("parses WebFetch with domain: WebFetch(domain:github.com)", () => {
        expect(parsePermissionRule("WebFetch(domain:github.com)")).toEqual({
          tool: "WebFetch",
          prompt: "domain:github.com",
        });
      });

      it("parses WebFetch with domain: WebFetch(domain:docs.anthropic.com)", () => {
        expect(parsePermissionRule("WebFetch(domain:docs.anthropic.com)")).toEqual({
          tool: "WebFetch",
          prompt: "domain:docs.anthropic.com",
        });
      });

      it("parses WebFetch with domain: WebFetch(domain:stackoverflow.com)", () => {
        expect(parsePermissionRule("WebFetch(domain:stackoverflow.com)")).toEqual({
          tool: "WebFetch",
          prompt: "domain:stackoverflow.com",
        });
      });
    });

    describe("MCP tool patterns", () => {
      it("parses MCP tool: mcp__typescript-tools", () => {
        expect(parsePermissionRule("mcp__typescript-tools")).toEqual({
          tool: "mcp__typescript-tools",
        });
      });

      it("parses MCP tool: mcp__server-name", () => {
        expect(parsePermissionRule("mcp__server-name")).toEqual({
          tool: "mcp__server-name",
        });
      });

      it("parses MCP tool with underscores: mcp__my_custom_server", () => {
        expect(parsePermissionRule("mcp__my_custom_server")).toEqual({
          tool: "mcp__my_custom_server",
        });
      });
    });

    describe("Skill tool patterns", () => {
      it("parses Skill with name: Skill(ts-refine)", () => {
        expect(parsePermissionRule("Skill(ts-refine)")).toEqual({
          tool: "Skill",
          prompt: "ts-refine",
        });
      });

      it("parses Skill with name: Skill(frontend-design)", () => {
        expect(parsePermissionRule("Skill(frontend-design)")).toEqual({
          tool: "Skill",
          prompt: "frontend-design",
        });
      });
    });

    describe("edge cases", () => {
      it("handles unparseable input as tool name", () => {
        // パースできない場合はそのまま tool として扱う
        expect(parsePermissionRule("some-random-string")).toEqual({
          tool: "some-random-string",
        });
      });

      it("handles empty parentheses", () => {
        expect(parsePermissionRule("Bash()")).toEqual({
          tool: "Bash()",
        });
      });

      it("handles nested parentheses in command", () => {
        expect(parsePermissionRule("Bash(echo $(pwd))")).toEqual({
          tool: "Bash",
          prompt: "echo $(pwd)",
        });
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

    it("serializes WebFetch with domain", () => {
      expect(serializePermissionRule({ tool: "WebFetch", prompt: "domain:github.com" })).toBe(
        "WebFetch(domain:github.com)"
      );
    });

    it("serializes Skill with name", () => {
      expect(serializePermissionRule({ tool: "Skill", prompt: "ts-refine" })).toBe("Skill(ts-refine)");
    });

    it("serializes Edit with path", () => {
      expect(serializePermissionRule({ tool: "Edit", path: "./src/**" })).toBe("Edit(./src/**)");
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
      expect(parsePermissionRules(123)).toEqual([]);
      expect(parsePermissionRules({})).toEqual([]);
    });

    it("handles empty array", () => {
      expect(parsePermissionRules([])).toEqual([]);
    });
  });

  describe("serializePermissionRules", () => {
    it("serializes array of rules", () => {
      const input = [
        { tool: "Bash", prompt: "npm run lint" },
        { tool: "Read", path: "./.env" },
        { tool: "mcp__tools" },
      ];
      expect(serializePermissionRules(input)).toEqual(["Bash(npm run lint)", "Read(./.env)", "mcp__tools"]);
    });

    it("serializes empty array", () => {
      expect(serializePermissionRules([])).toEqual([]);
    });
  });

  describe("round-trip (parse -> serialize)", () => {
    it("maintains integrity for basic patterns", () => {
      const original = ["Bash", "WebFetch", "Read", "NotebookRead", "NotebookEdit"];
      const parsed = parsePermissionRules(original);
      const serialized = serializePermissionRules(parsed);
      expect(serialized).toEqual(original);
    });

    it("maintains integrity for tool with arguments", () => {
      const original = [
        "Bash(npm run lint)",
        "Read(./.env)",
        "mcp__typescript-tools",
        "WebFetch(domain:github.com)",
        "Skill(ts-refine)",
        "Edit(./src/**)",
      ];
      const parsed = parsePermissionRules(original);
      const serialized = serializePermissionRules(parsed);
      expect(serialized).toEqual(original);
    });

    it("maintains integrity for wildcard patterns", () => {
      const original = ["Bash(*)", "Bash(npm run *)", "Bash(git * main)", "Bash(* --version)", "Bash(* --help *)"];
      const parsed = parsePermissionRules(original);
      const serialized = serializePermissionRules(parsed);
      expect(serialized).toEqual(original);
    });

    it("maintains integrity for legacy colon syntax", () => {
      const original = ["Bash(ls:*)", "Bash(cat:*)", "Bash(npm run:*)"];
      const parsed = parsePermissionRules(original);
      const serialized = serializePermissionRules(parsed);
      expect(serialized).toEqual(original);
    });
  });

  describe("real Claude Code settings (from docs)", () => {
    it("parses example allow array", () => {
      // ドキュメントの例
      const allow = ["Bash(npm run lint)", "Bash(npm run test *)", "Read(~/.zshrc)"];
      const parsed = parsePermissionRules(allow);

      expect(parsed).toHaveLength(3);
      expect(parsed[0]).toEqual({ tool: "Bash", prompt: "npm run lint" });
      expect(parsed[1]).toEqual({ tool: "Bash", prompt: "npm run test *" });
      expect(parsed[2]).toEqual({ tool: "Read", path: "~/.zshrc" });
    });

    it("parses example deny array", () => {
      // ドキュメントの例
      const deny = ["Bash(curl *)", "Read(./.env)", "Read(./.env.*)", "Read(./secrets/**)"];
      const parsed = parsePermissionRules(deny);

      expect(parsed).toHaveLength(4);
      expect(parsed[0]).toEqual({ tool: "Bash", prompt: "curl *" });
      expect(parsed[1]).toEqual({ tool: "Read", path: "./.env" });
      expect(parsed[2]).toEqual({ tool: "Read", path: "./.env.*" });
      expect(parsed[3]).toEqual({ tool: "Read", path: "./secrets/**" });
    });

    it("parses example ask array", () => {
      // ドキュメントの例
      const ask = ["Bash(git push *)"];
      const parsed = parsePermissionRules(ask);

      expect(parsed).toHaveLength(1);
      expect(parsed[0]).toEqual({ tool: "Bash", prompt: "git push *" });
    });

    it("parses combined example from docs", () => {
      // ドキュメントの Combined example
      const config = {
        allow: ["Bash(npm run *)", "Bash(git commit *)", "Bash(git * main)", "Bash(* --version)", "Bash(* --help *)"],
        ask: ["Bash(git push *)"],
        deny: ["Bash(curl *)", "WebFetch", "Read(./.env)", "Read(./.env.*)", "Read(./secrets/**)"],
      };

      const allowParsed = parsePermissionRules(config.allow);
      const askParsed = parsePermissionRules(config.ask);
      const denyParsed = parsePermissionRules(config.deny);

      expect(allowParsed).toHaveLength(5);
      expect(askParsed).toHaveLength(1);
      expect(denyParsed).toHaveLength(5);

      // verify deny rules
      expect(denyParsed[0]).toEqual({ tool: "Bash", prompt: "curl *" });
      expect(denyParsed[1]).toEqual({ tool: "WebFetch" });
      expect(denyParsed[2]).toEqual({ tool: "Read", path: "./.env" });
      expect(denyParsed[3]).toEqual({ tool: "Read", path: "./.env.*" });
      expect(denyParsed[4]).toEqual({ tool: "Read", path: "./secrets/**" });
    });

    it("parses real user settings", () => {
      // 実際のユーザー設定例
      const allow = [
        "mcp__typescript-tools",
        "Bash(ls:*)",
        "Bash(cat:*)",
        "Bash(pwd:*)",
        "Bash(cd:*)",
        "Bash(find:*)",
        "Bash(grep:*)",
        "Bash(rg:*)",
        "Bash(npm:*)",
        "Bash(bun:*)",
        "Bash(node:*)",
        "Bash(python:*)",
        "Bash(make:*)",
        "Bash(jq:*)",
        "Bash(curl:*)",
        "Bash(echo:*)",
        "Bash(gh:*)",
        "WebFetch(domain:github.com)",
        "WebFetch(domain:docs.anthropic.com)",
        "WebFetch(domain:stackoverflow.com)",
        "WebFetch(domain:developer.mozilla.org)",
        "WebFetch(domain:npmjs.com)",
        "WebFetch(domain:nextjs.org)",
        "Skill(ts-refine)",
      ];
      const deny = ["Bash(rm -rf /)", "NotebookRead", "NotebookEdit"];

      const allowParsed = parsePermissionRules(allow);
      const denyParsed = parsePermissionRules(deny);

      expect(allowParsed).toHaveLength(24);
      expect(denyParsed).toHaveLength(3);

      // Verify first item (MCP tool)
      expect(allowParsed[0]).toEqual({ tool: "mcp__typescript-tools" });

      // Verify WebFetch domains
      expect(allowParsed[17]).toEqual({ tool: "WebFetch", prompt: "domain:github.com" });

      // Verify Skill
      expect(allowParsed[23]).toEqual({ tool: "Skill", prompt: "ts-refine" });

      // Verify deny rules
      expect(denyParsed).toEqual([
        { tool: "Bash", prompt: "rm -rf /" },
        { tool: "NotebookRead" },
        { tool: "NotebookEdit" },
      ]);
    });
  });
});
