import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ExpandableListSettingEditor } from "./ExpandableListSettingEditor";
import { SettingsProvider } from "@/settings-state/settings-context";
import { I18nProvider } from "@/i18n/index";
import { AppSettingsProvider } from "@/app-settings/index";
import type { SettingDefinition } from "@/settings-schema/setting-definition";

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <AppSettingsProvider>
      <I18nProvider>
        <SettingsProvider>{ui}</SettingsProvider>
      </I18nProvider>
    </AppSettingsProvider>
  );
}

const ARRAY_DEFINITION: SettingDefinition = {
  key: "test.expandable",
  label: "Test Expandable",
  description: "A test expandable setting",
  category: "general",
  valueType: { kind: "array", itemType: { kind: "string" } },
  scopes: ["user"],
};

describe("ExpandableListSettingEditor", () => {
  describe("rendering", () => {
    it("renders collapsed by default", () => {
      const { container } = renderWithProviders(<ExpandableListSettingEditor definition={ARRAY_DEFINITION} />);

      // Key should be visible in code element
      const keyElement = container.querySelector("code");
      expect(keyElement).toHaveTextContent("test.expandable");

      // Add button should NOT be visible when collapsed
      expect(screen.queryByRole("button", { name: /add/i })).not.toBeInTheDocument();
    });

    it("renders summary badge", () => {
      renderWithProviders(<ExpandableListSettingEditor definition={ARRAY_DEFINITION} />);

      expect(screen.getByText("empty")).toBeInTheDocument();
    });

    it("renders expand icon", () => {
      const { container } = renderWithProviders(<ExpandableListSettingEditor definition={ARRAY_DEFINITION} />);

      const expandIcon = container.querySelector('[class*="expandIcon"]');
      expect(expandIcon).toBeInTheDocument();
    });
  });

  describe("expand/collapse", () => {
    it("expands on header click", async () => {
      renderWithProviders(<ExpandableListSettingEditor definition={ARRAY_DEFINITION} />);

      const header = screen.getByRole("button");
      await userEvent.click(header);

      // Add button should be visible when expanded
      expect(screen.getByRole("button", { name: /add/i })).toBeInTheDocument();
    });

    it("collapses on second header click", async () => {
      renderWithProviders(<ExpandableListSettingEditor definition={ARRAY_DEFINITION} />);

      const header = screen.getByRole("button");

      // Expand
      await userEvent.click(header);
      expect(screen.getByRole("button", { name: /add/i })).toBeInTheDocument();

      // Find header again (it's the first button)
      const buttons = screen.getAllByRole("button");
      const headerBtn = buttons[0] as HTMLElement;

      // Collapse
      await userEvent.click(headerBtn);
      expect(screen.queryByRole("button", { name: /add/i })).not.toBeInTheDocument();
    });

    it("rotates expand icon when expanded", async () => {
      const { container } = renderWithProviders(<ExpandableListSettingEditor definition={ARRAY_DEFINITION} />);

      const header = screen.getByRole("button");
      await userEvent.click(header);

      const expandIcon = container.querySelector('[class*="rotated"]');
      expect(expandIcon).toBeInTheDocument();
    });
  });

  describe("structure", () => {
    it("has header with info and control", () => {
      const { container } = renderWithProviders(<ExpandableListSettingEditor definition={ARRAY_DEFINITION} />);

      const info = container.querySelector('[class*="info"]');
      expect(info).toBeInTheDocument();

      const control = container.querySelector('[class*="control"]');
      expect(control).toBeInTheDocument();
    });

    it("shows content area when expanded", async () => {
      const { container } = renderWithProviders(<ExpandableListSettingEditor definition={ARRAY_DEFINITION} />);

      // Content should not exist when collapsed
      expect(container.querySelector('[class*="content"]')).not.toBeInTheDocument();

      const header = screen.getByRole("button");
      await userEvent.click(header);

      // Content should exist when expanded
      expect(container.querySelector('[class*="content"]')).toBeInTheDocument();
    });
  });
});
