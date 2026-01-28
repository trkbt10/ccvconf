import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RichSelect, type RichSelectOption } from "./RichSelect";

const TEST_OPTIONS: RichSelectOption[] = [
  { value: "bash", label: "Bash", description: "シェルコマンドを実行" },
  { value: "read", label: "Read", description: "ファイルの内容を読み取る" },
  { value: "write", label: "Write", description: "ファイルを作成・上書き" },
];

const OPTIONS_WITH_DISABLED: RichSelectOption[] = [
  { value: "a", label: "Option A", description: "First option" },
  { value: "b", label: "Option B", description: "Second option", disabled: true },
  { value: "c", label: "Option C", description: "Third option" },
];

describe("RichSelect", () => {
  describe("rendering", () => {
    it("renders trigger with placeholder when no value matches", () => {
      render(
        <RichSelect id="test" value="" options={TEST_OPTIONS} onChange={vi.fn()} placeholder="Select an option..." />
      );

      expect(screen.getByRole("combobox")).toHaveTextContent("Select an option...");
    });

    it("renders trigger with selected option label", () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} />);

      expect(screen.getByRole("combobox")).toHaveTextContent("Bash");
    });

    it("renders dropdown when open", async () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} />);

      await userEvent.click(screen.getByRole("combobox"));

      expect(screen.getByRole("listbox")).toBeInTheDocument();
      expect(screen.getAllByRole("option")).toHaveLength(3);
    });

    it("renders options with labels and descriptions", async () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} />);

      await userEvent.click(screen.getByRole("combobox"));

      // Bash appears in both trigger and option, so check for multiple
      expect(screen.getAllByText("Bash")).toHaveLength(2);
      expect(screen.getByText("シェルコマンドを実行")).toBeInTheDocument();
      expect(screen.getByText("Read")).toBeInTheDocument();
      expect(screen.getByText("ファイルの内容を読み取る")).toBeInTheDocument();
    });
  });

  describe("mouse interaction", () => {
    it("opens dropdown on click", async () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} />);

      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

      await userEvent.click(screen.getByRole("combobox"));

      expect(screen.getByRole("listbox")).toBeInTheDocument();
    });

    it("closes dropdown on click when open", async () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} />);

      await userEvent.click(screen.getByRole("combobox"));
      expect(screen.getByRole("listbox")).toBeInTheDocument();

      await userEvent.click(screen.getByRole("combobox"));
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });

    it("selects option on click", async () => {
      const onChange = vi.fn();
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={onChange} />);

      await userEvent.click(screen.getByRole("combobox"));
      await userEvent.click(screen.getByText("Read"));

      expect(onChange).toHaveBeenCalledWith("read");
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });

    it("does not select disabled options", async () => {
      const onChange = vi.fn();
      render(<RichSelect id="test" value="a" options={OPTIONS_WITH_DISABLED} onChange={onChange} />);

      await userEvent.click(screen.getByRole("combobox"));
      await userEvent.click(screen.getByText("Option B"));

      expect(onChange).not.toHaveBeenCalled();
      expect(screen.getByRole("listbox")).toBeInTheDocument();
    });
  });

  describe("keyboard navigation", () => {
    it("opens dropdown on Enter", async () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} />);

      const trigger = screen.getByRole("combobox");
      trigger.focus();
      await userEvent.keyboard("{Enter}");

      expect(screen.getByRole("listbox")).toBeInTheDocument();
    });

    it("opens dropdown on Space", async () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} />);

      const trigger = screen.getByRole("combobox");
      trigger.focus();
      await userEvent.keyboard(" ");

      expect(screen.getByRole("listbox")).toBeInTheDocument();
    });

    it("opens dropdown on ArrowDown", async () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} />);

      const trigger = screen.getByRole("combobox");
      trigger.focus();
      await userEvent.keyboard("{ArrowDown}");

      expect(screen.getByRole("listbox")).toBeInTheDocument();
    });

    it("closes dropdown on Escape", async () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} />);

      await userEvent.click(screen.getByRole("combobox"));
      expect(screen.getByRole("listbox")).toBeInTheDocument();

      await userEvent.keyboard("{Escape}");
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });

    it("navigates options with ArrowDown/ArrowUp", async () => {
      render(<RichSelect id="test" value="" options={TEST_OPTIONS} onChange={vi.fn()} />);

      const trigger = screen.getByRole("combobox");
      trigger.focus();
      await userEvent.keyboard("{ArrowDown}");

      // First ArrowDown opens and highlights first option
      await userEvent.keyboard("{ArrowDown}");

      // Check aria-activedescendant is set
      expect(trigger).toHaveAttribute("aria-activedescendant", "test-option-0");

      await userEvent.keyboard("{ArrowDown}");
      expect(trigger).toHaveAttribute("aria-activedescendant", "test-option-1");

      await userEvent.keyboard("{ArrowUp}");
      expect(trigger).toHaveAttribute("aria-activedescendant", "test-option-0");
    });

    it("selects highlighted option on Enter", async () => {
      const onChange = vi.fn();
      render(<RichSelect id="test" value="" options={TEST_OPTIONS} onChange={onChange} />);

      const trigger = screen.getByRole("combobox");
      trigger.focus();
      await userEvent.keyboard("{ArrowDown}"); // Open
      await userEvent.keyboard("{ArrowDown}"); // Highlight first
      await userEvent.keyboard("{Enter}"); // Select

      expect(onChange).toHaveBeenCalledWith("bash");
    });

    it("skips disabled options during navigation", async () => {
      render(<RichSelect id="test" value="" options={OPTIONS_WITH_DISABLED} onChange={vi.fn()} />);

      const trigger = screen.getByRole("combobox");
      trigger.focus();
      await userEvent.keyboard("{ArrowDown}"); // Open
      await userEvent.keyboard("{ArrowDown}"); // Highlight first (a)
      expect(trigger).toHaveAttribute("aria-activedescendant", "test-option-0");

      await userEvent.keyboard("{ArrowDown}"); // Should skip disabled (b) and go to (c)
      expect(trigger).toHaveAttribute("aria-activedescendant", "test-option-2");
    });

    it("handles Home/End keys", async () => {
      render(<RichSelect id="test" value="" options={TEST_OPTIONS} onChange={vi.fn()} />);

      const trigger = screen.getByRole("combobox");
      trigger.focus();
      await userEvent.keyboard("{ArrowDown}"); // Open

      await userEvent.keyboard("{End}");
      expect(trigger).toHaveAttribute("aria-activedescendant", "test-option-2");

      await userEvent.keyboard("{Home}");
      expect(trigger).toHaveAttribute("aria-activedescendant", "test-option-0");
    });
  });

  describe("accessibility", () => {
    it("has correct ARIA attributes on trigger", () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} />);

      const trigger = screen.getByRole("combobox");
      expect(trigger).toHaveAttribute("aria-haspopup", "listbox");
      expect(trigger).toHaveAttribute("aria-expanded", "false");
      expect(trigger).toHaveAttribute("aria-controls", "test-listbox");
    });

    it("updates aria-expanded when open", async () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} />);

      const trigger = screen.getByRole("combobox");
      expect(trigger).toHaveAttribute("aria-expanded", "false");

      await userEvent.click(trigger);
      expect(trigger).toHaveAttribute("aria-expanded", "true");
    });

    it("has correct ARIA attributes on options", async () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} />);

      await userEvent.click(screen.getByRole("combobox"));

      const options = screen.getAllByRole("option");
      expect(options[0]).toHaveAttribute("aria-selected", "true");
      expect(options[1]).toHaveAttribute("aria-selected", "false");
    });

    it("marks disabled options with aria-disabled", async () => {
      render(<RichSelect id="test" value="a" options={OPTIONS_WITH_DISABLED} onChange={vi.fn()} />);

      await userEvent.click(screen.getByRole("combobox"));

      const options = screen.getAllByRole("option");
      expect(options[1]).toHaveAttribute("aria-disabled", "true");
    });
  });

  describe("disabled state", () => {
    it("does not open when disabled", async () => {
      render(<RichSelect id="test" value="bash" options={TEST_OPTIONS} onChange={vi.fn()} disabled />);

      const trigger = screen.getByRole("combobox");
      expect(trigger).toBeDisabled();

      await userEvent.click(trigger);
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });
  });

  describe("unknown values", () => {
    it("displays unknown value as label", () => {
      render(<RichSelect id="test" value="mcp__typescript-tools" options={TEST_OPTIONS} onChange={vi.fn()} />);

      expect(screen.getByRole("combobox")).toHaveTextContent("mcp__typescript-tools");
    });

    it("displays NotebookRead as label when not in options", () => {
      render(<RichSelect id="test" value="NotebookRead" options={TEST_OPTIONS} onChange={vi.fn()} />);

      expect(screen.getByRole("combobox")).toHaveTextContent("NotebookRead");
    });
  });
});
