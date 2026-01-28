import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TitleBarActions } from "./TitleBarActions";
import { SettingsProvider } from "@/settings-state/settings-context";

function renderWithProvider(ui: React.ReactElement) {
  return render(<SettingsProvider>{ui}</SettingsProvider>);
}

describe("TitleBarActions", () => {
  describe("button rendering", () => {
    it("renders Import button with text", () => {
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const importButton = screen.getByRole("button", { name: /import/i });
      expect(importButton).toBeInTheDocument();
      expect(importButton).toBeVisible();
      expect(screen.getByText("Import")).toBeInTheDocument();
    });

    it("renders Export button with text", () => {
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const exportButton = screen.getByRole("button", { name: /export/i });
      expect(exportButton).toBeInTheDocument();
      expect(exportButton).toBeVisible();
      expect(screen.getByText("Export")).toBeInTheDocument();
    });

    it("renders Copy button with title", () => {
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const copyButton = screen.getByTitle("Copy");
      expect(copyButton).toBeInTheDocument();
      expect(copyButton).toBeVisible();
    });

    it("renders Preview button with title", () => {
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const previewButton = screen.getByTitle("Preview");
      expect(previewButton).toBeInTheDocument();
      expect(previewButton).toBeVisible();
    });

    it("renders all four action buttons", () => {
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      // Text buttons
      expect(screen.getByText("Import")).toBeVisible();
      expect(screen.getByText("Export")).toBeVisible();

      // Icon buttons
      expect(screen.getByTitle("Copy")).toBeVisible();
      expect(screen.getByTitle("Preview")).toBeVisible();
    });

    it("renders hidden file input for import", () => {
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const fileInput = document.querySelector('input[type="file"]');
      expect(fileInput).toBeInTheDocument();
      expect(fileInput).toHaveAttribute("accept", ".json");
    });
  });

  describe("button states", () => {
    it("Export button is disabled when settings are empty", () => {
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const exportButton = screen.getByRole("button", { name: /export/i });
      expect(exportButton).toBeDisabled();
    });

    it("Copy button is disabled when settings are empty", () => {
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const copyButton = screen.getByTitle("Copy");
      expect(copyButton).toBeDisabled();
    });

    it("Import button is always enabled", () => {
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const importButton = screen.getByRole("button", { name: /import/i });
      expect(importButton).toBeEnabled();
    });

    it("Preview button is always enabled", () => {
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const previewButton = screen.getByTitle("Preview");
      expect(previewButton).toBeEnabled();
    });
  });

  describe("preview toggle", () => {
    it("calls onTogglePreview when Preview button is clicked", async () => {
      const user = userEvent.setup();
      const onTogglePreview = vi.fn();
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={onTogglePreview} />);

      const previewButton = screen.getByTitle("Preview");
      await user.click(previewButton);

      expect(onTogglePreview).toHaveBeenCalledTimes(1);
    });

    it("applies active class when showPreview is true", () => {
      renderWithProvider(<TitleBarActions showPreview={true} onTogglePreview={vi.fn()} />);

      const previewButton = screen.getByTitle("Preview");
      expect(previewButton.className).toContain("active");
    });

    it("does not apply active class when showPreview is false", () => {
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const previewButton = screen.getByTitle("Preview");
      expect(previewButton.className).not.toContain("active");
    });
  });

  describe("import functionality", () => {
    it("triggers file input click when Import button is clicked", async () => {
      const user = userEvent.setup();
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      const clickSpy = vi.spyOn(fileInput, "click");

      const importButton = screen.getByRole("button", { name: /import/i });
      await user.click(importButton);

      expect(clickSpy).toHaveBeenCalled();
    });
  });

  describe("button structure", () => {
    it("renders buttons in correct order: Import, Export, divider, Copy, Preview", () => {
      renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const buttons = screen.getAllByRole("button");
      expect(buttons).toHaveLength(4);

      // Verify order by checking content
      expect(buttons[0]).toHaveTextContent("Import");
      expect(buttons[1]).toHaveTextContent("Export");
      expect(buttons[2]).toHaveAttribute("title", "Copy");
      expect(buttons[3]).toHaveAttribute("title", "Preview");
    });

    it("renders divider between text buttons and icon buttons", () => {
      const { container } = renderWithProvider(<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />);

      const divider = container.querySelector('[class*="divider"]');
      expect(divider).toBeInTheDocument();
    });
  });
});
