import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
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
});
