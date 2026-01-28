import { describe, it, expect } from "vitest";
import {
  flattenPermissions,
  unflattenPermissions,
  addRule,
  updateRule,
  removeRule,
  generateRuleId,
  type FlatPermissionRule,
} from "./permission-utils";

describe("permission-utils", () => {
  describe("flattenPermissions", () => {
    it("flattens empty arrays", () => {
      const result = flattenPermissions([], [], []);
      expect(result).toEqual([]);
    });

    it("flattens rules in deny > ask > allow order", () => {
      const allow = [{ tool: "Bash", prompt: "npm test" }];
      const ask = [{ tool: "Read" }];
      const deny = [{ tool: "Write", path: "./.env" }];

      const result = flattenPermissions(allow, ask, deny);

      expect(result).toHaveLength(3);
      expect(result[0]!.permission).toBe("deny");
      expect(result[0]!.tool).toBe("Write");
      expect(result[1]!.permission).toBe("ask");
      expect(result[1]!.tool).toBe("Read");
      expect(result[2]!.permission).toBe("allow");
      expect(result[2]!.tool).toBe("Bash");
    });

    it("preserves prompt and path fields", () => {
      const allow = [{ tool: "Bash", prompt: "npm *" }];
      const ask: never[] = [];
      const deny = [{ tool: "Read", path: "./secrets/**" }];

      const result = flattenPermissions(allow, ask, deny);

      expect(result[0]!.prompt).toBeUndefined();
      expect(result[0]!.path).toBe("./secrets/**");
      expect(result[1]!.prompt).toBe("npm *");
      expect(result[1]!.path).toBeUndefined();
    });

    it("generates unique ids", () => {
      const allow = [{ tool: "Bash" }, { tool: "Read" }];
      const ask = [{ tool: "Write" }];
      const deny = [{ tool: "Edit" }];

      const result = flattenPermissions(allow, ask, deny);

      const ids = result.map((r) => r.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });
  });

  describe("unflattenPermissions", () => {
    it("unflattens empty array", () => {
      const result = unflattenPermissions([]);
      expect(result).toEqual({ allow: [], ask: [], deny: [] });
    });

    it("groups rules by permission type", () => {
      const rules: FlatPermissionRule[] = [
        { id: "deny-0", permission: "deny", tool: "Write" },
        { id: "allow-0", permission: "allow", tool: "Bash", prompt: "npm test" },
        { id: "ask-0", permission: "ask", tool: "Read" },
      ];

      const result = unflattenPermissions(rules);

      expect(result.allow).toHaveLength(1);
      expect(result.allow[0]!.tool).toBe("Bash");
      expect(result.ask).toHaveLength(1);
      expect(result.ask[0]!.tool).toBe("Read");
      expect(result.deny).toHaveLength(1);
      expect(result.deny[0]!.tool).toBe("Write");
    });

    it("preserves prompt and path in output", () => {
      const rules: FlatPermissionRule[] = [
        { id: "allow-0", permission: "allow", tool: "Bash", prompt: "npm *" },
        { id: "deny-0", permission: "deny", tool: "Read", path: "./.env" },
      ];

      const result = unflattenPermissions(rules);

      expect(result.allow[0]!.prompt).toBe("npm *");
      expect(result.deny[0]!.path).toBe("./.env");
    });
  });

  describe("roundtrip", () => {
    it("preserves data through flatten/unflatten cycle", () => {
      const originalAllow = [{ tool: "Bash", prompt: "npm test" }];
      const originalAsk = [{ tool: "Read" }];
      const originalDeny = [{ tool: "Write", path: "./.env" }];

      const flat = flattenPermissions(originalAllow, originalAsk, originalDeny);
      const result = unflattenPermissions(flat);

      expect(result.allow).toEqual(originalAllow);
      expect(result.ask).toEqual(originalAsk);
      expect(result.deny).toEqual(originalDeny);
    });
  });

  describe("addRule", () => {
    it("adds rule with default permission", () => {
      const rules: FlatPermissionRule[] = [];
      const result = addRule(rules, "Bash");

      expect(result).toHaveLength(1);
      expect(result[0]!.tool).toBe("Bash");
      expect(result[0]!.permission).toBe("ask");
    });

    it("adds rule with specified permission", () => {
      const rules: FlatPermissionRule[] = [];
      const result = addRule(rules, "Write", "deny");

      expect(result[0]!.permission).toBe("deny");
    });
  });

  describe("updateRule", () => {
    it("updates rule fields", () => {
      const rules: FlatPermissionRule[] = [{ id: "ask-0", permission: "ask", tool: "Bash" }];
      const result = updateRule(rules, "ask-0", { prompt: "npm test" });

      expect(result[0]!.prompt).toBe("npm test");
      expect(result[0]!.tool).toBe("Bash");
    });

    it("generates new id when permission changes", () => {
      const rules: FlatPermissionRule[] = [{ id: "ask-0", permission: "ask", tool: "Bash" }];
      const result = updateRule(rules, "ask-0", { permission: "deny" });

      expect(result[0]!.id).toBe("deny-0");
      expect(result[0]!.permission).toBe("deny");
    });
  });

  describe("removeRule", () => {
    it("removes rule by id", () => {
      const rules: FlatPermissionRule[] = [
        { id: "ask-0", permission: "ask", tool: "Bash" },
        { id: "ask-1", permission: "ask", tool: "Read" },
      ];
      const result = removeRule(rules, "ask-0");

      expect(result).toHaveLength(1);
      expect(result[0]!.tool).toBe("Read");
    });
  });

  describe("generateRuleId", () => {
    it("generates unique id based on permission count", () => {
      const rules: FlatPermissionRule[] = [
        { id: "ask-0", permission: "ask", tool: "Bash" },
        { id: "ask-1", permission: "ask", tool: "Read" },
      ];

      const id = generateRuleId("ask", rules);
      expect(id).toBe("ask-2");
    });

    it("counts only same permission type", () => {
      const rules: FlatPermissionRule[] = [
        { id: "ask-0", permission: "ask", tool: "Bash" },
        { id: "deny-0", permission: "deny", tool: "Read" },
      ];

      const id = generateRuleId("deny", rules);
      expect(id).toBe("deny-1");
    });
  });
});
