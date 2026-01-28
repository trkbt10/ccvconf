import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CodeEditor } from "./CodeEditor";

describe("CodeEditor", () => {
  describe("rendering", () => {
    it("renders textarea with value", () => {
      render(<CodeEditor value="echo 'hello'" onChange={vi.fn()} language="bash" />);

      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveValue("echo 'hello'");
    });

    it("renders with placeholder", () => {
      render(<CodeEditor value="" onChange={vi.fn()} language="bash" placeholder="Enter command..." />);

      const textarea = screen.getByRole("textbox");
      expect(textarea).toHaveAttribute("placeholder", "Enter command...");
    });
  });

  describe("interactions", () => {
    it("calls onChange when value changes", async () => {
      const onChange = vi.fn();
      render(<CodeEditor value="" onChange={onChange} language="bash" />);

      const textarea = screen.getByRole("textbox");
      await userEvent.type(textarea, "ls -la");

      expect(onChange).toHaveBeenCalled();
    });
  });

  describe("syntax highlighting", () => {
    it("renders highlighted code overlay", async () => {
      const { container } = render(<CodeEditor value="echo 'hello'" onChange={vi.fn()} language="bash" />);

      // Wait for shiki to load and render
      await waitFor(
        () => {
          const highlight = container.querySelector('[class*="highlight"]');
          expect(highlight).toBeInTheDocument();
        },
        { timeout: 3000 }
      );
    });
  });

  describe("disabled state", () => {
    it("disables textarea when disabled", () => {
      render(<CodeEditor value="test" onChange={vi.fn()} language="bash" disabled />);

      const textarea = screen.getByRole("textbox");
      expect(textarea).toBeDisabled();
    });
  });
});
