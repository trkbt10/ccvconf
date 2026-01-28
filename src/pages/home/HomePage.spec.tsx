import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HomePage } from "./HomePage";
import { I18nProvider } from "@/i18n/index";

function renderWithProviders(ui: React.ReactElement) {
  return render(<I18nProvider>{ui}</I18nProvider>);
}

describe("HomePage", () => {
  describe("TitleBarActions integration", () => {
    it("renders Import button in title bar", () => {
      renderWithProviders(<HomePage />);

      expect(screen.getByText("Import")).toBeVisible();
    });

    it("renders Export button in title bar", () => {
      renderWithProviders(<HomePage />);

      expect(screen.getByText("Export")).toBeVisible();
    });

    it("renders Copy button in title bar", () => {
      renderWithProviders(<HomePage />);

      expect(screen.getByTitle("Copy")).toBeVisible();
    });

    it("renders Preview button in title bar", () => {
      renderWithProviders(<HomePage />);

      expect(screen.getByTitle("Preview")).toBeVisible();
    });
  });

  describe("Import file integration", () => {
    it("reflects imported values in settings editors", async () => {
      const user = userEvent.setup();
      renderWithProviders(<HomePage />);

      // Create a mock file with settings
      const settingsData = {
        language: "japanese",
        outputStyle: "Explanatory",
      };
      const file = new File([JSON.stringify(settingsData)], "settings.json", { type: "application/json" });

      // Find the file input and trigger import
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      expect(fileInput).toBeInTheDocument();

      await user.upload(fileInput, file);

      // Wait for the values to be reflected in the UI
      await waitFor(() => {
        // Find the language input and check its value
        const languageInput = screen.getByPlaceholderText("japanese") as HTMLInputElement;
        expect(languageInput.value).toBe("japanese");
      });
    });

    it("reflects real Claude Code settings file structure with nested permissions", async () => {
      const user = userEvent.setup();
      renderWithProviders(<HomePage />);

      // Real Claude Code settings file structure
      const realSettingsData = {
        language: "japanese",
        permissions: {
          allow: ["Bash(npm run lint)"],
          deny: ["Bash(rm -rf /)"],
        },
      };
      const file = new File([JSON.stringify(realSettingsData)], "settings.json", { type: "application/json" });

      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      await user.upload(fileInput, file);

      // Verify language is reflected (stays on General category)
      await waitFor(() => {
        const languageInput = screen.getByPlaceholderText("japanese") as HTMLInputElement;
        expect(languageInput.value).toBe("japanese");
      });
    });
  });
});
