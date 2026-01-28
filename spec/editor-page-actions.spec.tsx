import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { EditorPage } from "@/pages/editor/EditorPage";
import { I18nProvider } from "@/i18n/index";

function renderWithProviders(ui: React.ReactElement) {
  return render(<I18nProvider>{ui}</I18nProvider>);
}

describe("EditorPage actions integration", () => {
  it("renders Import button in title bar", () => {
    renderWithProviders(<EditorPage />);

    expect(screen.getByText("Import")).toBeInTheDocument();
  });

  it("renders Export button in title bar", () => {
    renderWithProviders(<EditorPage />);

    expect(screen.getByText("Export")).toBeInTheDocument();
  });

  it("renders Copy button in title bar", () => {
    renderWithProviders(<EditorPage />);

    expect(screen.getByTitle("Copy")).toBeInTheDocument();
  });

  it("renders Preview button in title bar", () => {
    renderWithProviders(<EditorPage />);

    expect(screen.getByTitle("Preview")).toBeInTheDocument();
  });
});
