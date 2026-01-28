import { describe, it, expect } from "vitest";
import { parsePermissionRules } from "./permission-parser";
import { flattenPermissions } from "@/editor-controls/permission-utils";

describe("Real Claude Code settings parsing", () => {
  const realSettings = {
    includeCoAuthoredBy: false,
    permissions: {
      allow: [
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
      ],
      deny: ["Bash(rm -rf /)", "NotebookRead", "NotebookEdit"],
      defaultMode: "default",
    },
    enabledPlugins: {
      "figma@claude-plugins-official": false,
      "frontend-design@claude-plugins-official": true,
    },
    plugins: ["/Users/terukichi/Workspaces/trkbt10/teruichi-skills"],
    alwaysThinkingEnabled: true,
    promptSuggestionEnabled: false,
  };

  it("parses deny array correctly", () => {
    const deny = parsePermissionRules(realSettings.permissions.deny);

    expect(deny).toHaveLength(3);
    expect(deny[0]).toEqual({ tool: "Bash", prompt: "rm -rf /" });
    expect(deny[1]).toEqual({ tool: "NotebookRead" });
    expect(deny[2]).toEqual({ tool: "NotebookEdit" });
  });

  it("parses allow array correctly", () => {
    const allow = parsePermissionRules(realSettings.permissions.allow);

    expect(allow).toHaveLength(24);
    expect(allow[0]).toEqual({ tool: "mcp__typescript-tools" });
    expect(allow[1]).toEqual({ tool: "Bash", prompt: "ls:*" });
  });

  it("flattens permissions correctly", () => {
    const allow = parsePermissionRules(realSettings.permissions.allow);
    const ask = parsePermissionRules([]); // No ask rules in this config
    const deny = parsePermissionRules(realSettings.permissions.deny);

    const flat = flattenPermissions(allow, ask, deny);

    // Should have 24 allow + 0 ask + 3 deny = 27 rules
    expect(flat).toHaveLength(27);

    // Deny rules should come first
    const denyRules = flat.filter((r) => r.permission === "deny");
    expect(denyRules).toHaveLength(3);

    // Allow rules should come last
    const allowRules = flat.filter((r) => r.permission === "allow");
    expect(allowRules).toHaveLength(24);

    // No ask rules
    const askRules = flat.filter((r) => r.permission === "ask");
    expect(askRules).toHaveLength(0);
  });

  it("includes NotebookRead and NotebookEdit in flattened rules", () => {
    const allow = parsePermissionRules(realSettings.permissions.allow);
    const ask = parsePermissionRules([]);
    const deny = parsePermissionRules(realSettings.permissions.deny);

    const flat = flattenPermissions(allow, ask, deny);

    const notebookReadRule = flat.find((r) => r.tool === "NotebookRead");
    const notebookEditRule = flat.find((r) => r.tool === "NotebookEdit");

    expect(notebookReadRule).toBeDefined();
    expect(notebookReadRule?.permission).toBe("deny");
    expect(notebookEditRule).toBeDefined();
    expect(notebookEditRule?.permission).toBe("deny");
  });
});
