import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { UnifiedPermissionsEditor } from "./UnifiedPermissionsEditor";
import type { PermissionRule } from "@/settings-schema/value-type";

describe("UnifiedPermissionsEditor", () => {
  const defaultProps = {
    allow: [] as PermissionRule[],
    ask: [] as PermissionRule[],
    deny: [] as PermissionRule[],
    onChangeAllow: vi.fn(),
    onChangeAsk: vi.fn(),
    onChangeDeny: vi.fn(),
  };

  it("renders correct number of rows for real settings", () => {
    const allow = [
      { tool: "mcp__typescript-tools" },
      { tool: "Bash", prompt: "ls:*" },
      { tool: "Bash", prompt: "cat:*" },
    ];
    const ask: PermissionRule[] = [];
    const deny = [{ tool: "Bash", prompt: "rm -rf /" }, { tool: "NotebookRead" }, { tool: "NotebookEdit" }];

    render(<UnifiedPermissionsEditor {...defaultProps} allow={allow} ask={ask} deny={deny} />);

    // Should render exactly 6 rows (3 allow + 0 ask + 3 deny)
    const removeButtons = screen.getAllByRole("button", { name: /remove rule/i });
    expect(removeButtons).toHaveLength(6);
  });

  it("renders deny rules with correct tools", () => {
    const deny = [{ tool: "Bash", prompt: "rm -rf /" }, { tool: "NotebookRead" }, { tool: "NotebookEdit" }];

    render(<UnifiedPermissionsEditor {...defaultProps} deny={deny} />);

    const removeButtons = screen.getAllByRole("button", { name: /remove rule/i });
    expect(removeButtons).toHaveLength(3);
  });

  it("renders empty state when no rules", () => {
    render(<UnifiedPermissionsEditor {...defaultProps} />);

    expect(screen.getByText(/no rules defined/i)).toBeInTheDocument();
  });

  it("renders NotebookRead and NotebookEdit tools correctly", () => {
    const deny = [{ tool: "NotebookRead" }, { tool: "NotebookEdit" }];

    render(<UnifiedPermissionsEditor {...defaultProps} deny={deny} />);

    // Should have 2 remove buttons for 2 deny rules
    const removeButtons = screen.getAllByRole("button", { name: /remove rule/i });
    expect(removeButtons).toHaveLength(2);
  });
});
