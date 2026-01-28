/**
 * English translations
 */

import type { Translations } from "../types.ts";

export const en: Translations = {
  settings: {
    // General
    model: {
      label: "Model",
      description: "The AI model to use for conversations.",
    },
    language: {
      label: "Language",
      description: "The language Claude Code will use to respond (e.g., japanese, spanish).",
    },
    outputStyle: {
      label: "Output Style",
      description: "Adjust the system prompt style (e.g., Explanatory).",
    },
    cleanupPeriodDays: {
      label: "Cleanup Period",
      description: "Days before inactive sessions are deleted (0 = immediate).",
    },
    autoUpdatesChannel: {
      label: "Auto Updates Channel",
      description: "Release channel for automatic updates: stable or latest.",
    },
    apiKeyHelper: {
      label: "API Key Helper",
      description: "Custom script to generate authentication values.",
    },
    plansDirectory: {
      label: "Plans Directory",
      description: "Directory for storing plan files.",
    },
    respectGitignore: {
      label: "Respect .gitignore",
      description: "Whether @ file picker respects .gitignore.",
    },

    // Permissions
    "permissions.allow": {
      label: "Allow Rules",
      description: "Tools and operations always allowed without prompting.",
    },
    "permissions.ask": {
      label: "Ask Rules",
      description: "Tools requiring confirmation before execution.",
    },
    "permissions.deny": {
      label: "Deny Rules",
      description: "Tools always denied (takes precedence over allow).",
    },
    "permissions.additionalDirectories": {
      label: "Additional Directories",
      description: "Additional working directories Claude can access.",
    },
    "permissions.defaultMode": {
      label: "Default Mode",
      description: "Default permission mode when no specific rule matches.",
    },
    "permissions.disableBypassPermissionsMode": {
      label: "Disable Bypass Mode",
      description: "Prevent bypassPermissions mode (managed only).",
    },

    // Environment
    env: {
      label: "Environment Variables",
      description: "Environment variables applied to every session.",
    },

    // Hooks
    hooks: {
      label: "Hooks",
      description: "Custom commands to run before/after tool executions.",
    },
    disableAllHooks: {
      label: "Disable All Hooks",
      description: "Temporarily disable all hooks without removing configuration.",
    },

    // Sandbox
    "sandbox.enabled": {
      label: "Enable Sandbox",
      description: "Run commands in sandboxed environment (macOS, Linux, WSL2).",
    },
    "sandbox.autoAllowBashIfSandboxed": {
      label: "Auto Allow Sandboxed Bash",
      description: "Auto-approve sandboxed bash commands.",
    },
    "sandbox.excludedCommands": {
      label: "Excluded Commands",
      description: "Commands that bypass the sandbox.",
    },
    "sandbox.allowUnsandboxedCommands": {
      label: "Allow Unsandboxed Commands",
      description: "Allow dangerouslyDisableSandbox parameter.",
    },
    "sandbox.network.allowUnixSockets": {
      label: "Allow Unix Sockets",
      description: "Unix socket paths accessible in sandbox.",
    },
    "sandbox.network.allowLocalBinding": {
      label: "Allow Local Binding",
      description: "Allow binding to localhost ports (macOS).",
    },
    "sandbox.network.httpProxyPort": {
      label: "HTTP Proxy Port",
      description: "Custom HTTP proxy port for sandbox.",
    },
    "sandbox.network.socksProxyPort": {
      label: "SOCKS Proxy Port",
      description: "Custom SOCKS5 proxy port for sandbox.",
    },
    "sandbox.enableWeakerNestedSandbox": {
      label: "Weaker Nested Sandbox",
      description: "Enable weaker sandbox for unprivileged Docker (reduces security).",
    },

    // Attribution
    "attribution.commit": {
      label: "Commit Attribution",
      description: "Git commit attribution text (supports trailers).",
    },
    "attribution.pr": {
      label: "PR Attribution",
      description: "Pull request attribution text.",
    },

    // MCP
    enableAllProjectMcpServers: {
      label: "Enable All Project MCP Servers",
      description: "Auto-approve all project .mcp.json servers.",
    },
    enabledMcpjsonServers: {
      label: "Enabled MCP Servers",
      description: "Allowlist of specific MCP servers from .mcp.json.",
    },
    disabledMcpjsonServers: {
      label: "Disabled MCP Servers",
      description: "Denylist of specific MCP servers from .mcp.json.",
    },
    allowedMcpServers: {
      label: "Allowed MCP Servers",
      description: "Allowlist of configurable MCP servers (managed only).",
    },
    deniedMcpServers: {
      label: "Denied MCP Servers",
      description: "Denylist of blocked MCP servers (managed only).",
    },

    // Plugins
    enabledPlugins: {
      label: "Enabled Plugins",
      description: "Plugin enable/disable status (format: name@marketplace).",
    },
    extraKnownMarketplaces: {
      label: "Extra Marketplaces",
      description: "Additional plugin marketplaces to make available.",
    },
    strictKnownMarketplaces: {
      label: "Strict Marketplaces",
      description: "Allowlist of permitted plugin marketplace sources (managed only).",
    },

    // UI
    statusLine: {
      label: "Status Line",
      description: "Custom status line command configuration.",
    },
    alwaysThinkingEnabled: {
      label: "Always Thinking",
      description: "Enable extended thinking by default.",
    },
    showTurnDuration: {
      label: "Show Turn Duration",
      description: 'Show turn duration messages (e.g., "Cooked for 1m 6s").',
    },
    spinnerTipsEnabled: {
      label: "Spinner Tips",
      description: "Show tips in spinner while Claude works.",
    },
    terminalProgressBarEnabled: {
      label: "Terminal Progress Bar",
      description: "Enable terminal progress bar in compatible terminals.",
    },
    fileSuggestion: {
      label: "File Suggestion",
      description: "Custom script for @ file autocomplete.",
    },
  },

  categories: {
    general: {
      label: "General",
      description: "Basic settings for Claude Code behavior",
    },
    permissions: {
      label: "Permissions",
      description: "Control which tools and operations are allowed",
    },
    environment: {
      label: "Environment",
      description: "Environment variables and runtime configuration",
    },
    hooks: {
      label: "Hooks",
      description: "Commands that run before or after tool executions",
    },
    sandbox: {
      label: "Sandbox",
      description: "Sandboxing and security settings",
    },
    attribution: {
      label: "Attribution",
      description: "Settings for commit and PR attribution",
    },
    model: {
      label: "Model",
      description: "AI model selection and configuration",
    },
    plugins: {
      label: "Plugins",
      description: "Plugin and extension settings",
    },
    mcp: {
      label: "MCP",
      description: "MCP server configuration",
    },
    ui: {
      label: "UI",
      description: "Display and interface settings",
    },
    advanced: {
      label: "Advanced",
      description: "Advanced settings for power users",
    },
  },

  ui: {
    add: "Add",
    delete: "Delete",
    noItems: "No items",
    noSettings: "No settings available for this category.",
    export: "Export",
    import: "Import",
    preview: "Preview",
    scope: {
      managed: "Managed",
      user: "User",
      project: "Project",
      local: "Local",
    },
  },
};
