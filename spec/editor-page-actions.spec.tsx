import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { RootLayout } from "@/routes/RootLayout";
import { SettingsPage } from "@/pages/settings/SettingsPage";
import { I18nProvider } from "@/i18n/index";
import { AppSettingsProvider } from "@/app-settings/index";

function renderWithProviders(initialPath = "/general") {
  return render(
    <AppSettingsProvider>
      <I18nProvider>
        <MemoryRouter initialEntries={[initialPath]}>
          <Routes>
            <Route path="/:category" element={<RootLayout />}>
              <Route index element={<SettingsPage />} />
            </Route>
          </Routes>
        </MemoryRouter>
      </I18nProvider>
    </AppSettingsProvider>
  );
}

describe("SettingsPage actions integration", () => {
  it("renders Import button in title bar", () => {
    renderWithProviders();

    expect(screen.getByText("Import")).toBeInTheDocument();
  });

  it("renders Export button in title bar", () => {
    renderWithProviders();

    expect(screen.getByText("Export")).toBeInTheDocument();
  });

  it("renders Copy button in title bar", () => {
    renderWithProviders();

    expect(screen.getByTitle("Copy")).toBeInTheDocument();
  });

  it("renders Preview button in title bar", () => {
    renderWithProviders();

    expect(screen.getByTitle("Preview")).toBeInTheDocument();
  });
});
