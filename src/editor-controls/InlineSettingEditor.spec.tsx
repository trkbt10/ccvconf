import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InlineSettingEditor } from "./InlineSettingEditor";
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

const STRING_DEFINITION: SettingDefinition = {
  key: "test.string",
  label: "Test String",
  description: "A test string setting",
  category: "general",
  valueType: { kind: "string", placeholder: "Enter text..." },
  scopes: ["user"],
};

const BOOLEAN_DEFINITION: SettingDefinition = {
  key: "test.boolean",
  label: "Test Boolean",
  description: "A test boolean setting",
  category: "general",
  valueType: { kind: "boolean" },
  scopes: ["user"],
};

const NUMBER_DEFINITION: SettingDefinition = {
  key: "test.number",
  label: "Test Number",
  description: "A test number setting",
  category: "general",
  valueType: { kind: "number", min: 0, max: 100 },
  scopes: ["user"],
};

const ENUM_DEFINITION: SettingDefinition = {
  key: "test.enum",
  label: "Test Enum",
  description: "A test enum setting",
  category: "general",
  valueType: { kind: "enum", options: ["option1", "option2", "option3"] },
  scopes: ["user"],
};

describe("InlineSettingEditor", () => {
  describe("rendering", () => {
    it("renders setting key", () => {
      const { container } = renderWithProviders(<InlineSettingEditor definition={STRING_DEFINITION} />);

      // Key is shown in a code element
      const keyElement = container.querySelector("code");
      expect(keyElement).toHaveTextContent("test.string");
    });

    it("renders text input for string type", () => {
      renderWithProviders(<InlineSettingEditor definition={STRING_DEFINITION} />);

      expect(screen.getByRole("textbox")).toBeInTheDocument();
    });

    it("renders switch for boolean type", () => {
      renderWithProviders(<InlineSettingEditor definition={BOOLEAN_DEFINITION} />);

      expect(screen.getByRole("switch")).toBeInTheDocument();
    });

    it("renders number input for number type", () => {
      renderWithProviders(<InlineSettingEditor definition={NUMBER_DEFINITION} />);

      expect(screen.getByRole("spinbutton")).toBeInTheDocument();
    });

    it("renders select for enum type", () => {
      renderWithProviders(<InlineSettingEditor definition={ENUM_DEFINITION} />);

      expect(screen.getByRole("combobox")).toBeInTheDocument();
    });
  });

  describe("structure", () => {
    it("has info and control sections", () => {
      const { container } = renderWithProviders(<InlineSettingEditor definition={STRING_DEFINITION} />);

      const info = container.querySelector('[class*="info"]');
      expect(info).toBeInTheDocument();

      const control = container.querySelector('[class*="control"]');
      expect(control).toBeInTheDocument();
    });
  });

  describe("interactions", () => {
    it("toggles switch on click", async () => {
      renderWithProviders(<InlineSettingEditor definition={BOOLEAN_DEFINITION} />);

      const switchBtn = screen.getByRole("switch");
      expect(switchBtn).toHaveAttribute("aria-checked", "false");

      await userEvent.click(switchBtn);

      expect(switchBtn).toHaveAttribute("aria-checked", "true");
    });

    it("allows text input", async () => {
      renderWithProviders(<InlineSettingEditor definition={STRING_DEFINITION} />);

      const input = screen.getByRole("textbox");
      await userEvent.type(input, "test value");

      expect(input).toHaveValue("test value");
    });
  });
});
