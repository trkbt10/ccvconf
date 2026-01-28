import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ContentArea } from "@/layout/ContentArea";
import { TitleBarActions } from "@/layout/TitleBarActions";
import { SettingsProvider } from "@/settings-state/settings-context";

function renderWithProvider(ui: React.ReactElement) {
  return render(<SettingsProvider>{ui}</SettingsProvider>);
}

describe("ContentArea with TitleBarActions", () => {
  it("renders TitleBarActions as actions prop", () => {
    renderWithProvider(
      <ContentArea title="Test Title" actions={<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />}>
        <div>Content</div>
      </ContentArea>
    );

    expect(screen.getByText("Import")).toBeInTheDocument();
    expect(screen.getByText("Export")).toBeInTheDocument();
    expect(screen.getByTitle("Copy")).toBeInTheDocument();
    expect(screen.getByTitle("Preview")).toBeInTheDocument();
  });

  it("renders title alongside actions", () => {
    renderWithProvider(
      <ContentArea title="Settings" actions={<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />}>
        <div>Content</div>
      </ContentArea>
    );

    expect(screen.getByText("Settings")).toBeInTheDocument();
    expect(screen.getByText("Import")).toBeInTheDocument();
  });

  it("renders traffic lights alongside actions", () => {
    const { container } = renderWithProvider(
      <ContentArea title="Test" actions={<TitleBarActions showPreview={false} onTogglePreview={vi.fn()} />}>
        <div>Content</div>
      </ContentArea>
    );

    // Check for traffic lights (3 colored spans)
    const lights = container.querySelectorAll('[class*="light"]');
    expect(lights.length).toBeGreaterThanOrEqual(3);

    // And actions should also be present
    expect(screen.getByText("Import")).toBeInTheDocument();
  });
});
