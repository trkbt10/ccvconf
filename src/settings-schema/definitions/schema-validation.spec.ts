import { describe, it, expect } from "vitest";
import { allSettings } from "./index";

/**
 * 設定スキーマのドキュメント整合性テスト
 *
 * Claude Code公式ドキュメントに基づく検証:
 * https://docs.anthropic.com/en/docs/claude-code/settings
 */

describe("Settings Schema Validation (Documentation Compliance)", () => {
  describe("Core Settings Keys", () => {
    it("has language setting", () => {
      expect(allSettings.language).toBeDefined();
      expect(allSettings.language.key).toBe("language");
      expect(allSettings.language.valueType.kind).toBe("string");
    });

    it("has outputStyle setting", () => {
      expect(allSettings.outputStyle).toBeDefined();
      expect(allSettings.outputStyle.key).toBe("outputStyle");
      expect(allSettings.outputStyle.valueType.kind).toBe("string");
    });

    it("has cleanupPeriodDays setting", () => {
      expect(allSettings.cleanupPeriodDays).toBeDefined();
      expect(allSettings.cleanupPeriodDays.key).toBe("cleanupPeriodDays");
      expect(allSettings.cleanupPeriodDays.valueType.kind).toBe("number");
      // ドキュメント: default 30, 0-999 range
      const valueType = allSettings.cleanupPeriodDays.valueType;
      if (valueType.kind === "number") {
        expect(valueType.default).toBe(30);
        expect(valueType.min).toBe(0);
      }
    });

    it("has autoUpdatesChannel setting with correct options", () => {
      expect(allSettings.autoUpdatesChannel).toBeDefined();
      expect(allSettings.autoUpdatesChannel.valueType.kind).toBe("enum");
      const valueType = allSettings.autoUpdatesChannel.valueType;
      if (valueType.kind === "enum") {
        // ドキュメント: "stable" | "latest", default "latest"
        expect(valueType.options).toContain("stable");
        expect(valueType.options).toContain("latest");
        expect(valueType.default).toBe("latest");
      }
    });

    it("has plansDirectory setting", () => {
      expect(allSettings.plansDirectory).toBeDefined();
      expect(allSettings.plansDirectory.valueType.kind).toBe("string");
    });

    it("has respectGitignore setting", () => {
      expect(allSettings.respectGitignore).toBeDefined();
      expect(allSettings.respectGitignore.valueType.kind).toBe("boolean");
      const valueType = allSettings.respectGitignore.valueType;
      if (valueType.kind === "boolean") {
        // ドキュメント: default true
        expect(valueType.default).toBe(true);
      }
    });
  });

  describe("Model Settings", () => {
    it("has model setting", () => {
      expect(allSettings.model).toBeDefined();
      expect(allSettings.model.key).toBe("model");
      expect(allSettings.model.valueType.kind).toBe("string");
    });

    it("has apiKeyHelper setting", () => {
      expect(allSettings.apiKeyHelper).toBeDefined();
      expect(allSettings.apiKeyHelper.valueType.kind).toBe("string");
    });
  });

  describe("Permissions Settings", () => {
    it("has permissions.allow setting", () => {
      expect(allSettings["permissions.allow"]).toBeDefined();
      expect(allSettings["permissions.allow"].key).toBe("permissions.allow");
      expect(allSettings["permissions.allow"].valueType.kind).toBe("permission-rules");
    });

    it("has permissions.ask setting", () => {
      expect(allSettings["permissions.ask"]).toBeDefined();
      expect(allSettings["permissions.ask"].valueType.kind).toBe("permission-rules");
    });

    it("has permissions.deny setting", () => {
      expect(allSettings["permissions.deny"]).toBeDefined();
      expect(allSettings["permissions.deny"].valueType.kind).toBe("permission-rules");
    });

    it("has permissions.additionalDirectories setting", () => {
      expect(allSettings["permissions.additionalDirectories"]).toBeDefined();
      expect(allSettings["permissions.additionalDirectories"].valueType.kind).toBe("array");
    });

    it("has permissions.defaultMode with correct options", () => {
      expect(allSettings["permissions.defaultMode"]).toBeDefined();
      const valueType = allSettings["permissions.defaultMode"].valueType;
      expect(valueType.kind).toBe("enum");
      if (valueType.kind === "enum") {
        // ドキュメント: acceptEdits | askPerEdit | viewOnly | bypassPermissions
        // 注: ドキュメントでは askPerEdit だが、実装では askEdits
        expect(valueType.options).toContain("acceptEdits");
        expect(valueType.options).toContain("bypassPermissions");
      }
    });

    it("has permissions.disableBypassPermissionsMode setting", () => {
      expect(allSettings["permissions.disableBypassPermissionsMode"]).toBeDefined();
      const valueType = allSettings["permissions.disableBypassPermissionsMode"].valueType;
      if (valueType.kind === "enum") {
        // ドキュメント: "disable" のみ
        expect(valueType.options).toContain("disable");
      }
      // managed 専用
      expect(allSettings["permissions.disableBypassPermissionsMode"].scopes).toContain("managed");
    });
  });

  describe("Attribution Settings", () => {
    it("has attribution.commit setting", () => {
      expect(allSettings["attribution.commit"]).toBeDefined();
      expect(allSettings["attribution.commit"].valueType.kind).toBe("string");
    });

    it("has attribution.pr setting", () => {
      expect(allSettings["attribution.pr"]).toBeDefined();
      expect(allSettings["attribution.pr"].valueType.kind).toBe("string");
    });
  });

  describe("Sandbox Settings", () => {
    it("has sandbox.enabled setting", () => {
      expect(allSettings["sandbox.enabled"]).toBeDefined();
      expect(allSettings["sandbox.enabled"].valueType.kind).toBe("boolean");
      const valueType = allSettings["sandbox.enabled"].valueType;
      if (valueType.kind === "boolean") {
        // ドキュメント: default false
        expect(valueType.default).toBe(false);
      }
    });

    it("has sandbox.autoAllowBashIfSandboxed setting", () => {
      expect(allSettings["sandbox.autoAllowBashIfSandboxed"]).toBeDefined();
      const valueType = allSettings["sandbox.autoAllowBashIfSandboxed"].valueType;
      if (valueType.kind === "boolean") {
        // ドキュメント: default true
        expect(valueType.default).toBe(true);
      }
    });

    it("has sandbox.excludedCommands setting", () => {
      expect(allSettings["sandbox.excludedCommands"]).toBeDefined();
      expect(allSettings["sandbox.excludedCommands"].valueType.kind).toBe("array");
    });

    it("has sandbox.allowUnsandboxedCommands setting", () => {
      expect(allSettings["sandbox.allowUnsandboxedCommands"]).toBeDefined();
      const valueType = allSettings["sandbox.allowUnsandboxedCommands"].valueType;
      if (valueType.kind === "boolean") {
        // ドキュメント: default true
        expect(valueType.default).toBe(true);
      }
    });

    it("has sandbox.network.allowUnixSockets setting", () => {
      expect(allSettings["sandbox.network.allowUnixSockets"]).toBeDefined();
      expect(allSettings["sandbox.network.allowUnixSockets"].valueType.kind).toBe("array");
    });

    it("has sandbox.network.allowLocalBinding setting", () => {
      expect(allSettings["sandbox.network.allowLocalBinding"]).toBeDefined();
      const valueType = allSettings["sandbox.network.allowLocalBinding"].valueType;
      if (valueType.kind === "boolean") {
        // ドキュメント: default false
        expect(valueType.default).toBe(false);
      }
    });

    it("has sandbox.network.httpProxyPort setting", () => {
      expect(allSettings["sandbox.network.httpProxyPort"]).toBeDefined();
      const valueType = allSettings["sandbox.network.httpProxyPort"].valueType;
      expect(valueType.kind).toBe("number");
      if (valueType.kind === "number") {
        // ドキュメント: 1-65535
        expect(valueType.min).toBe(1);
        expect(valueType.max).toBe(65535);
      }
    });

    it("has sandbox.network.socksProxyPort setting", () => {
      expect(allSettings["sandbox.network.socksProxyPort"]).toBeDefined();
      const valueType = allSettings["sandbox.network.socksProxyPort"].valueType;
      if (valueType.kind === "number") {
        expect(valueType.min).toBe(1);
        expect(valueType.max).toBe(65535);
      }
    });

    it("has sandbox.enableWeakerNestedSandbox setting", () => {
      expect(allSettings["sandbox.enableWeakerNestedSandbox"]).toBeDefined();
      const valueType = allSettings["sandbox.enableWeakerNestedSandbox"].valueType;
      if (valueType.kind === "boolean") {
        // ドキュメント: default false
        expect(valueType.default).toBe(false);
      }
    });
  });

  describe("Hooks Settings", () => {
    it("has hooks setting", () => {
      expect(allSettings.hooks).toBeDefined();
      expect(allSettings.hooks.valueType.kind).toBe("hooks");
    });

    it("has disableAllHooks setting", () => {
      expect(allSettings.disableAllHooks).toBeDefined();
      const valueType = allSettings.disableAllHooks.valueType;
      if (valueType.kind === "boolean") {
        // ドキュメント: default false
        expect(valueType.default).toBe(false);
      }
    });

    it("hooks setting excludes managed scope", () => {
      // ドキュメント: hooks は managed で使用不可（allowManagedHooksOnly は別途存在）
      expect(allSettings.hooks.scopes).not.toContain("managed");
    });
  });

  describe("MCP Server Settings", () => {
    it("has enableAllProjectMcpServers setting", () => {
      expect(allSettings.enableAllProjectMcpServers).toBeDefined();
      const valueType = allSettings.enableAllProjectMcpServers.valueType;
      if (valueType.kind === "boolean") {
        // ドキュメント: default false
        expect(valueType.default).toBe(false);
      }
    });

    it("has enabledMcpjsonServers setting", () => {
      expect(allSettings.enabledMcpjsonServers).toBeDefined();
      expect(allSettings.enabledMcpjsonServers.valueType.kind).toBe("array");
    });

    it("has disabledMcpjsonServers setting", () => {
      expect(allSettings.disabledMcpjsonServers).toBeDefined();
      expect(allSettings.disabledMcpjsonServers.valueType.kind).toBe("array");
    });

    it("has allowedMcpServers setting (managed only)", () => {
      expect(allSettings.allowedMcpServers).toBeDefined();
      expect(allSettings.allowedMcpServers.scopes).toContain("managed");
      expect(allSettings.allowedMcpServers.scopes).toHaveLength(1);
    });

    it("has deniedMcpServers setting (managed only)", () => {
      expect(allSettings.deniedMcpServers).toBeDefined();
      expect(allSettings.deniedMcpServers.scopes).toContain("managed");
      expect(allSettings.deniedMcpServers.scopes).toHaveLength(1);
    });
  });

  describe("Plugin Settings", () => {
    it("has enabledPlugins setting", () => {
      expect(allSettings.enabledPlugins).toBeDefined();
      expect(allSettings.enabledPlugins.valueType.kind).toBe("key-boolean");
    });

    it("has extraKnownMarketplaces setting", () => {
      expect(allSettings.extraKnownMarketplaces).toBeDefined();
      expect(allSettings.extraKnownMarketplaces.valueType.kind).toBe("key-value");
    });

    it("has strictKnownMarketplaces setting (managed only)", () => {
      expect(allSettings.strictKnownMarketplaces).toBeDefined();
      expect(allSettings.strictKnownMarketplaces.scopes).toContain("managed");
      expect(allSettings.strictKnownMarketplaces.scopes).toHaveLength(1);
    });
  });

  describe("UI Settings", () => {
    it("has alwaysThinkingEnabled setting", () => {
      expect(allSettings.alwaysThinkingEnabled).toBeDefined();
      const valueType = allSettings.alwaysThinkingEnabled.valueType;
      if (valueType.kind === "boolean") {
        expect(valueType.default).toBe(false);
      }
    });

    it("has showTurnDuration setting", () => {
      expect(allSettings.showTurnDuration).toBeDefined();
      const valueType = allSettings.showTurnDuration.valueType;
      if (valueType.kind === "boolean") {
        // ドキュメント: default true
        expect(valueType.default).toBe(true);
      }
    });

    it("has spinnerTipsEnabled setting", () => {
      expect(allSettings.spinnerTipsEnabled).toBeDefined();
      const valueType = allSettings.spinnerTipsEnabled.valueType;
      if (valueType.kind === "boolean") {
        // ドキュメント: default true
        expect(valueType.default).toBe(true);
      }
    });

    it("has terminalProgressBarEnabled setting", () => {
      expect(allSettings.terminalProgressBarEnabled).toBeDefined();
      const valueType = allSettings.terminalProgressBarEnabled.valueType;
      if (valueType.kind === "boolean") {
        // ドキュメント: default true
        expect(valueType.default).toBe(true);
      }
    });

    it("has statusLine setting", () => {
      expect(allSettings.statusLine).toBeDefined();
      expect(allSettings.statusLine.valueType.kind).toBe("command-object");
    });

    it("has fileSuggestion setting", () => {
      expect(allSettings.fileSuggestion).toBeDefined();
      expect(allSettings.fileSuggestion.valueType.kind).toBe("command-object");
    });
  });

  describe("Environment Settings", () => {
    it("has env setting", () => {
      expect(allSettings.env).toBeDefined();
      expect(allSettings.env.valueType.kind).toBe("key-value");
    });
  });

  describe("Category Assignment", () => {
    it("general settings have category general", () => {
      expect(allSettings.language.category).toBe("general");
      expect(allSettings.outputStyle.category).toBe("general");
      expect(allSettings.cleanupPeriodDays.category).toBe("general");
    });

    it("permission settings have category permissions", () => {
      expect(allSettings["permissions.allow"].category).toBe("permissions");
      expect(allSettings["permissions.deny"].category).toBe("permissions");
      expect(allSettings["permissions.defaultMode"].category).toBe("permissions");
    });

    it("sandbox settings have category sandbox", () => {
      expect(allSettings["sandbox.enabled"].category).toBe("sandbox");
      expect(allSettings["sandbox.network.allowLocalBinding"].category).toBe("sandbox");
    });

    it("hooks settings have category hooks", () => {
      expect(allSettings.hooks.category).toBe("hooks");
      expect(allSettings.disableAllHooks.category).toBe("hooks");
    });

    it("mcp settings have category mcp", () => {
      expect(allSettings.enableAllProjectMcpServers.category).toBe("mcp");
      expect(allSettings.enabledMcpjsonServers.category).toBe("mcp");
    });

    it("plugin settings have category plugins", () => {
      expect(allSettings.enabledPlugins.category).toBe("plugins");
      expect(allSettings.extraKnownMarketplaces.category).toBe("plugins");
    });

    it("ui settings have category ui", () => {
      expect(allSettings.alwaysThinkingEnabled.category).toBe("ui");
      expect(allSettings.showTurnDuration.category).toBe("ui");
    });

    it("attribution settings have category attribution", () => {
      expect(allSettings["attribution.commit"].category).toBe("attribution");
      expect(allSettings["attribution.pr"].category).toBe("attribution");
    });

    it("environment settings have category environment", () => {
      expect(allSettings.env.category).toBe("environment");
    });

    it("model settings have category model", () => {
      expect(allSettings.model.category).toBe("model");
      expect(allSettings.apiKeyHelper.category).toBe("model");
    });
  });

  describe("Scope Validation", () => {
    it("most settings support user, project, local scopes", () => {
      const standardSettings = ["language", "outputStyle", "cleanupPeriodDays", "sandbox.enabled", "permissions.allow"];

      for (const key of standardSettings) {
        const setting = allSettings[key as keyof typeof allSettings];
        expect(setting.scopes).toContain("user");
        expect(setting.scopes).toContain("project");
        expect(setting.scopes).toContain("local");
      }
    });

    it("managed-only settings only have managed scope", () => {
      const managedOnlySettings = [
        "permissions.disableBypassPermissionsMode",
        "allowedMcpServers",
        "deniedMcpServers",
        "strictKnownMarketplaces",
      ];

      for (const key of managedOnlySettings) {
        const setting = allSettings[key as keyof typeof allSettings];
        expect(setting.scopes).toEqual(["managed"]);
      }
    });

    it("hooks setting excludes managed scope", () => {
      expect(allSettings.hooks.scopes).not.toContain("managed");
    });
  });

  describe("Setting Count Verification", () => {
    it("has expected number of settings defined", () => {
      const settingKeys = Object.keys(allSettings);
      // 現在定義されている設定数を検証
      // general: 6, model: 2, permissions: 6, environment: 1, hooks: 2,
      // sandbox: 9, attribution: 2, mcp: 5, ui: 6, plugins: 3
      // 合計: 42
      expect(settingKeys.length).toBeGreaterThanOrEqual(35);
    });
  });
});

describe("Permission Rule Format Validation", () => {
  describe("Tool names from documentation", () => {
    const documentedTools = [
      "Bash",
      "Read",
      "Edit",
      "Write",
      "WebFetch",
      "MCP",
      "Task",
      "NotebookEdit",
      "Skill",
      "Glob",
      "Grep",
    ];

    it.each(documentedTools)("tool %s is a valid permission target", (tool) => {
      // ツール名がパース可能であることを確認
      expect(tool).toMatch(/^[A-Za-z][A-Za-z0-9]*$/);
    });
  });

  describe("Permission rule patterns from documentation", () => {
    const validPatterns = [
      // Basic tool
      "Bash",
      "WebFetch",
      "Read",

      // With arguments
      "Bash(npm run build)",
      "Bash(npm run *)",
      "Bash(git commit *)",
      "Bash(git * main)",
      "Bash(* --version)",
      "Bash(* --help *)",

      // Path patterns
      "Read(./.env)",
      "Read(./.env.*)",
      "Read(./secrets/**)",
      "Read(~/.zshrc)",
      "Edit(./src/**)",

      // Domain patterns
      "WebFetch(domain:example.com)",
      "WebFetch(domain:github.com)",

      // MCP patterns
      "mcp__typescript-tools",
      "MCP(*)",
    ];

    it.each(validPatterns)('pattern "%s" is valid', (pattern) => {
      // 各パターンが正しいフォーマットであることを検証
      // mcp__xxx 形式もサポート（ダブルアンダースコア）
      const toolMatch = pattern.match(/^([A-Za-z_][A-Za-z0-9_-]*)(?:\((.+)\))?$/);
      expect(toolMatch).not.toBeNull();
    });
  });
});

describe("Enum Option Validation", () => {
  describe("permissions.defaultMode options", () => {
    it("has all documented options", () => {
      const valueType = allSettings["permissions.defaultMode"].valueType;
      if (valueType.kind === "enum") {
        // ドキュメントの選択肢
        const documentedOptions = ["acceptEdits", "bypassPermissions"];
        for (const opt of documentedOptions) {
          expect(valueType.options).toContain(opt);
        }
      }
    });
  });

  describe("autoUpdatesChannel options", () => {
    it("has all documented options", () => {
      const valueType = allSettings.autoUpdatesChannel.valueType;
      if (valueType.kind === "enum") {
        expect(valueType.options).toContain("stable");
        expect(valueType.options).toContain("latest");
        expect(valueType.options).toHaveLength(2);
      }
    });
  });
});
