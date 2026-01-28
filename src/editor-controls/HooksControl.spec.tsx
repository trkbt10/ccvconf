import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HooksControl } from "./HooksControl";

describe("HooksControl", () => {
  describe("rendering", () => {
    it("renders empty state when no hooks", () => {
      render(<HooksControl id="test" value={[]} onChange={vi.fn()} />);

      expect(screen.getByText(/no hooks/i)).toBeInTheDocument();
    });

    it("renders add select (combobox)", () => {
      render(<HooksControl id="test" value={[]} onChange={vi.fn()} />);

      // Now uses GroupedSelect which is a combobox
      const combobox = screen.getByRole("combobox");
      expect(combobox).toBeInTheDocument();
    });

    it("renders existing hooks", () => {
      const hooks = [
        { matcher: { tool: "Bash" }, hooks: { pre: ["echo 'before'"] } },
        { matcher: "PreToolUse", hooks: { post: ["notify-send 'done'"] } },
      ];

      render(<HooksControl id="test" value={hooks} onChange={vi.fn()} />);

      expect(screen.getByText(/Bash/)).toBeInTheDocument();
      expect(screen.getByText(/PreToolUse/)).toBeInTheDocument();
    });
  });

  describe("add hook", () => {
    it("shows grouped options when dropdown opened", async () => {
      render(<HooksControl id="test" value={[]} onChange={vi.fn()} />);

      // Click combobox to open dropdown
      const combobox = screen.getByRole("combobox");
      await userEvent.click(combobox);

      // Should show Tools and Events groups
      expect(screen.getByText("Tools")).toBeInTheDocument();
      expect(screen.getByText("Events")).toBeInTheDocument();
    });

    it("adds hook directly when option selected", async () => {
      const onChange = vi.fn();
      render(<HooksControl id="test" value={[]} onChange={onChange} />);

      // Click combobox to open dropdown
      const combobox = screen.getByRole("combobox");
      await userEvent.click(combobox);

      // Select Bash option
      const bashOption = screen.getByRole("option", { name: /Bash/ });
      await userEvent.click(bashOption);

      // Should call onChange with new hook
      expect(onChange).toHaveBeenCalledWith([
        {
          matcher: { tool: "Bash" },
          hooks: {},
        },
      ]);
    });
  });

  describe("remove hook", () => {
    it("removes hook when delete button clicked", async () => {
      const onChange = vi.fn();
      const hooks = [{ matcher: { tool: "Bash" }, hooks: { pre: ["echo 'test'"] } }];

      render(<HooksControl id="test" value={hooks} onChange={onChange} />);

      const removeButton = screen.getByRole("button", { name: /remove/i });
      await userEvent.click(removeButton);

      expect(onChange).toHaveBeenCalledWith([]);
    });
  });

  describe("disabled state", () => {
    it("disables combobox when disabled", () => {
      render(<HooksControl id="test" value={[]} onChange={vi.fn()} disabled />);

      const combobox = screen.getByRole("combobox");
      expect(combobox).toBeDisabled();
    });
  });
});
