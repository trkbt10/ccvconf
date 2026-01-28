import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { EditorPage } from "./EditorPage";
import { I18nProvider } from "@/i18n/index";

function renderWithProviders(ui: React.ReactElement) {
  return render(<I18nProvider>{ui}</I18nProvider>);
}

describe("EditorPage", () => {
  describe("TitleBarActions integration", () => {
    it("renders Import button in title bar", () => {
      renderWithProviders(<EditorPage />);

      expect(screen.getByText("Import")).toBeVisible();
    });

    it("renders Export button in title bar", () => {
      renderWithProviders(<EditorPage />);

      expect(screen.getByText("Export")).toBeVisible();
    });

    it("renders Copy button in title bar", () => {
      renderWithProviders(<EditorPage />);

      expect(screen.getByTitle("Copy")).toBeVisible();
    });

    it("renders Preview button in title bar", () => {
      renderWithProviders(<EditorPage />);

      expect(screen.getByTitle("Preview")).toBeVisible();
    });

    it("renders all four action buttons", () => {
      renderWithProviders(<EditorPage />);

      expect(screen.getByText("Import")).toBeVisible();
      expect(screen.getByText("Export")).toBeVisible();
      expect(screen.getByTitle("Copy")).toBeVisible();
      expect(screen.getByTitle("Preview")).toBeVisible();
    });
  });
});
