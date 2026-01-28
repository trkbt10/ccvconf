import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ListSettingEditor } from "./ListSettingEditor";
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
  key: "test.array",
  label: "Test Array",
  description: "A test array setting",
  category: "general",
  valueType: { kind: "array", itemType: { kind: "string" } },
  scopes: ["user"],
};

const KEY_VALUE_DEFINITION: SettingDefinition = {
  key: "test.env",
  label: "Test Key-Value",
  description: "A test key-value setting",
  category: "general",
  valueType: {
    kind: "key-value",
    keyPlaceholder: "Variable",
    valuePlaceholder: "Value",
  },
  scopes: ["user"],
};

describe("ListSettingEditor", () => {
  describe("rendering", () => {
    it("renders header with title", () => {
      const { container } = renderWithProviders(<ListSettingEditor definition={ARRAY_DEFINITION} />);

      // Key should be shown in a code element
      const keyElement = container.querySelector("code");
      expect(keyElement).toHaveTextContent("test.array");
    });

    it("renders array editor", () => {
      renderWithProviders(<ListSettingEditor definition={ARRAY_DEFINITION} />);

      // Should have add button
      expect(screen.getByRole("button", { name: /add/i })).toBeInTheDocument();
    });

    it("renders key-value editor", () => {
      renderWithProviders(<ListSettingEditor definition={KEY_VALUE_DEFINITION} />);

      expect(screen.getByRole("button", { name: /add/i })).toBeInTheDocument();
    });
  });

  describe("structure", () => {
    it("has header and content sections", () => {
      const { container } = renderWithProviders(<ListSettingEditor definition={ARRAY_DEFINITION} />);

      // Container should exist
      const containerDiv = container.querySelector('[class*="container"]');
      expect(containerDiv).toBeInTheDocument();

      // Header should exist
      const header = container.querySelector('[class*="header"]');
      expect(header).toBeInTheDocument();

      // Content should exist
      const content = container.querySelector('[class*="content"]');
      expect(content).toBeInTheDocument();
    });
  });
});
