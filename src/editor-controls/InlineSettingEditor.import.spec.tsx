import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SettingsProvider, useSettingsActions, useSettingsContext } from "@/settings-state/settings-context";
import type { SettingsJsonValue } from "@/settings-state/settings-document";
import { I18nProvider } from "@/i18n/index";
import { AppSettingsProvider } from "@/app-settings/index";
import { InlineSettingEditor } from "./InlineSettingEditor";
import type { SettingDefinition } from "@/settings-schema/setting-definition";

const languageDefinition: SettingDefinition = {
  key: "language",
  label: "Language",
  description: "Language for responses",
  category: "general",
  valueType: { kind: "string", placeholder: "e.g., japanese" },
  scopes: ["user", "project", "local"],
};

function TestWrapper({ children }: { children: React.ReactNode }) {
  return (
    <AppSettingsProvider>
      <I18nProvider>
        <SettingsProvider>{children}</SettingsProvider>
      </I18nProvider>
    </AppSettingsProvider>
  );
}

// Helper component to trigger loadDocument
function LoadDocumentTrigger({ data }: { data: Record<string, SettingsJsonValue> }) {
  const actions = useSettingsActions();
  return (
    <button data-testid="load-trigger" onClick={() => actions.loadDocument("user", data)}>
      Load
    </button>
  );
}

describe("InlineSettingEditor after import", () => {
  it("displays imported string value in text input", async () => {
    const user = userEvent.setup();

    render(
      <TestWrapper>
        <LoadDocumentTrigger data={{ language: "japanese" }} />
        <InlineSettingEditor definition={languageDefinition} />
      </TestWrapper>
    );

    // Initially empty
    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input.value).toBe("");

    // Simulate import by clicking the trigger button
    await user.click(screen.getByTestId("load-trigger"));

    // Should now show imported value
    expect(input.value).toBe("japanese");
  });

  it("displays imported value when using nested key", async () => {
    const user = userEvent.setup();
    const nestedDefinition: SettingDefinition = {
      key: "permissions.defaultMode",
      label: "Default Mode",
      description: "Default permission mode",
      category: "permissions",
      valueType: { kind: "enum", options: ["allow", "ask", "deny"], default: "ask" },
      scopes: ["user", "project", "local"],
    };

    render(
      <TestWrapper>
        <LoadDocumentTrigger
          data={{
            permissions: {
              defaultMode: "deny",
            },
          }}
        />
        <InlineSettingEditor definition={nestedDefinition} />
      </TestWrapper>
    );

    // Simulate import
    await user.click(screen.getByTestId("load-trigger"));

    // Should show imported value
    const select = screen.getByRole("combobox") as HTMLSelectElement;
    expect(select.value).toBe("deny");
  });

  it("reflects real Claude Code settings file structure", async () => {
    const user = userEvent.setup();

    // Simulating the actual Claude Code settings.json structure
    const realSettingsData = {
      includeCoAuthoredBy: false,
      permissions: {
        allow: ["Bash(npm run lint)"],
        deny: ["Bash(rm -rf /)"],
        defaultMode: "acceptEdits",
      },
    };

    const defaultModeDefinition: SettingDefinition = {
      key: "permissions.defaultMode",
      label: "Default Mode",
      description: "Default permission mode",
      category: "permissions",
      valueType: {
        kind: "enum",
        options: ["acceptEdits", "askEdits", "readOnly", "bypassPermissions"],
        default: "askEdits",
      },
      scopes: ["user", "project", "local"],
    };

    render(
      <TestWrapper>
        <LoadDocumentTrigger data={realSettingsData} />
        <InlineSettingEditor definition={defaultModeDefinition} />
      </TestWrapper>
    );

    // Initially should show default value from schema
    const select = screen.getByRole("combobox") as HTMLSelectElement;
    expect(select.value).toBe("askEdits"); // Default from schema

    // Load the settings
    await user.click(screen.getByTestId("load-trigger"));

    // Should show the nested value from permissions.defaultMode
    expect(select.value).toBe("acceptEdits");
  });

  it("shows state values after load", async () => {
    const user = userEvent.setup();

    // Debug component to check state
    function StateDebug() {
      const { state } = useSettingsContext();
      return <pre data-testid="state-debug">{JSON.stringify(state.documents.user.values, null, 2)}</pre>;
    }

    render(
      <TestWrapper>
        <LoadDocumentTrigger data={{ language: "japanese", outputStyle: "Explanatory" }} />
        <StateDebug />
      </TestWrapper>
    );

    // Before loading
    expect(screen.getByTestId("state-debug").textContent).toBe("{}");

    // Load
    await user.click(screen.getByTestId("load-trigger"));

    // After loading
    expect(screen.getByTestId("state-debug").textContent).toContain("japanese");
  });
});
